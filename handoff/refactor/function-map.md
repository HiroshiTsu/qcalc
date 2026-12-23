# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,707、ページの関数の一番上の関数 1,606、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22858 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30688 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29717 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24245 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5158 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22602 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25681 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27573 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34200 | 205 | settings | 0520-settings.js |
| openPlot | 13496 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16411 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24897 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21688 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32448 | 193 | tools | 0480-tools-1.js |
| openWhole | 8938 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19006 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31426 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20681 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19772 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16634 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21480 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29317 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11243 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25998 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32202 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17197 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16156 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15909 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14195 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21154 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11405 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1690 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2681 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27807 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10668 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1697 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2187 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2422 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26172 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8068 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2646 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26300 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29590 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1694 | 46 | 2 | keepLine, releaseKept |
| histSel | 1672 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1699 | 7 | 2 | liveCell, liveCellOff |
| page | 1981 | 7 | 2 | setPage, settingsChanged |
| sugData | 12319 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36335 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1672 | 4 | 2 | closeNews, showNews |
| memory | 1674 | 4 | 2 | memAdd, memOp |
| fromBand | 1700 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5135 | 3 | 2 | commit, commitWork |
| stopping | 5135 | 3 | 2 | commit, commitWork |
| skinTip | 36400 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1672 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1699 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1770 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1698 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5135 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11778 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12319 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35021 | 1 | 2 | clearHistImport, importHistory |
| S | 808 | 80 | 1 | openSettings |
| NF | 879 | 45 | 1 | applyNumFmt |
| commaMode | 879 | 35 | 1 | applyNumFmt |
| engineReady | 3241 | 11 | 1 | startEngine |
| ansNos | 1581 | 8 | 1 | setAnsNos |
| PRO | 1130 | 6 | 1 | proChanged |
| keysFolded | 2231 | 6 | 1 | foldKeys |
| dualKeys | 2187 | 5 | 1 | applyDualKeys |
| histTouching | 1713 | 4 | 1 | histTouchEnd |
| rpnKeys | 2140 | 4 | 1 | buildKeypad |
| digitsSeen | 27017 | 4 | 1 | digitsMark |
| histReveal | 1703 | 3 | 1 | revealHistLine |
| pinch | 1830 | 3 | 1 | bindPinch |
| engineName | 34534 | 3 | 1 | startEngine |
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
| useExample | 11948 | 5 | — | 0160-examples.js |
| openExamples | 11953 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11987 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12022 | 7 | — | 0170-catalogs.js |
| catName | 12066 | 1 | — | 0170-catalogs.js |
| openCatalog | 12185 | 73 | — | 0170-catalogs.js |
| catalogRow | 12258 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12292 | 11 | — | 0170-catalogs.js |
| useItem | 12303 | 5 | — | 0170-catalogs.js |
| unitText | 12345 | 5 | — | 0170-catalogs.js |
| loadSugData | 12350 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12357 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12385 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12401 | 15 | — | 0170-catalogs.js |
| unitsIn | 12418 | 14 | — | 0170-catalogs.js |
| unitNote | 12432 | 1 | — | 0170-catalogs.js |
| conversionChips | 12467 | 13 | — | 0170-catalogs.js |
| nameChips | 12482 | 40 | — | 0170-catalogs.js |
| unitCategory | 12523 | 4 | — | 0170-catalogs.js |
| showSuggest | 12527 | 11 | — | 0170-catalogs.js |
| applySuggest | 12539 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12560 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12602 | 62 | — | 0170-catalogs.js |
| argContext | 12669 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12687 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12723 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12751 | 1 | — | 0180-plot.js |
| topParts | 12753 | 12 | — | 0180-plot.js |
| topEquals | 12766 | 9 | — | 0180-plot.js |
| lineItems | 12778 | 28 | — | 0180-plot.js |
| equal2dKey | 12810 | 1 | — | 0180-plot.js |
| equal2dFor | 12811 | 9 | — | 0180-plot.js |
| plotItems | 12820 | 7 | — | 0180-plot.js |
| itemDefines | 12830 | 1 | — | 0180-plot.js |
| boxKind | 12844 | 1 | — | 0180-plot.js |
| tRange | 12846 | 1 | — | 0180-plot.js |
| sampleCurve | 12848 | 27 | — | 0180-plot.js |
| marchCells | 12877 | 48 | — | 0180-plot.js |
| gridAxis | 12925 | 1 | — | 0180-plot.js |
| computeImplicit | 12927 | 50 | — | 0180-plot.js |
| implicitWindow | 12978 | 8 | — | 0180-plot.js |
| shownExpr | 12989 | 1 | — | 0180-plot.js |
| setItems | 12990 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13030 | 1 | — | 0190-sliders.js |
| sliderLetters | 13032 | 10 | — | 0190-sliders.js |
| withSliders | 13043 | 7 | — | 0190-sliders.js |
| sliderOf | 13053 | 9 | — | 0190-sliders.js |
| sliderSet | 13062 | 5 | — | 0190-sliders.js |
| sliderValues | 13067 | 5 | — | 0190-sliders.js |
| sliderShown | 13072 | 1 | — | 0190-sliders.js |
| sliderBox | 13075 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13203 | 22 | — | 0190-sliders.js |
| sliderGif | 13227 | 39 | — | 0190-sliders.js |
| frameWithBand | 13267 | 12 | — | 0190-sliders.js |
| closedCurve | 13281 | 6 | — | 0190-sliders.js |
| selfCrossings | 13293 | 35 | — | 0190-sliders.js |
| crossesItself | 13328 | 38 | — | 0190-sliders.js |
| overlapShare | 13369 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13405 | 1 | — | 0190-sliders.js |
| curveValue | 13406 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13422 | 23 | — | 0190-sliders.js |
| computeCurves | 13445 | 12 | — | 0190-sliders.js |
| curvesBox | 13458 | 8 | — | 0190-sliders.js |
| drawCurves | 13466 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13486 | 10 | — | 0190-sliders.js |
| openPlot | 13496 | 204 | — | 0190-sliders.js |
| openPlotWith | 13708 | 30 | — | 0190-sliders.js |
| askEngine | 13743 | 4 | — | 0190-sliders.js |
| askNumber | 13752 | 4 | — | 0190-sliders.js |
| askText | 13758 | 1 | — | 0190-sliders.js |
| withoutC | 13762 | 8 | — | 0190-sliders.js |
| applyPending | 13771 | 45 | — | 0190-sliders.js |
| compute | 13816 | 98 | — | 0190-sliders.js |
| autoView | 13914 | 50 | — | 0190-sliders.js |
| ctlRoom | 13965 | 4 | — | 0190-sliders.js |
| withoutRoom | 13970 | 5 | — | 0190-sliders.js |
| gifRoom | 13976 | 5 | — | 0190-sliders.js |
| niceStep | 13981 | 6 | — | 0190-sliders.js |
| engineNum | 13988 | 3 | — | 0190-sliders.js |
| fmt | 13992 | 7 | — | 0190-sliders.js |
| gridValues | 14001 | 8 | — | 0190-sliders.js |
| viewOk | 14010 | 4 | — | 0190-sliders.js |
| draw | 14014 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14125 | 27 | — | 0190-sliders.js |
| shortValue | 14154 | 10 | — | 0190-sliders.js |
| zoom | 14164 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14195 | 134 | — | 0190-sliders.js |
| showPoint | 14329 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14355 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14403 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14404 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14409 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14425 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14429 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14430 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14445 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14474 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14484 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14505 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14557 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14561 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14562 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14564 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14568 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14579 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14590 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14600 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14626 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14642 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14663 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14670 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14677 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14696 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14714 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14716 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14729 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14756 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14758 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14763 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14776 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14784 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14786 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14806 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14829 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14835 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14842 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14861 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14892 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14904 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14917 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14919 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14924 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14930 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14931 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14933 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14934 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14941 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14952 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14980 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15048 | 62 | — | 0230-area.js |
| syncAreaBox | 15111 | 8 | — | 0230-area.js |
| setAreaOpen | 15121 | 11 | — | 0230-area.js |
| revToggled | 15134 | 11 | — | 0230-area.js |
| revFailed | 15153 | 6 | — | 0230-area.js |
| revLit | 15159 | 1 | — | 0230-area.js |
| revTo3d | 15160 | 25 | — | 0230-area.js |
| revHint | 15187 | 13 | — | 0230-area.js |
| revReady | 15202 | 7 | — | 0230-area.js |
| buildShapes | 15213 | 27 | — | 0230-area.js |
| buildShapes2d | 15240 | 1 | — | 0230-area.js |
| drawShape2d | 15243 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15255 | 23 | — | 0230-area.js |
| areaG | 15278 | 1 | — | 0230-area.js |
| areaTyped | 15282 | 1 | — | 0230-area.js |
| areaPairChanged | 15283 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15355 | 16 | — | 0230-area.js |
| findCrossings | 15375 | 35 | — | 0230-area.js |
| crossingsOver | 15413 | 12 | — | 0230-area.js |
| niceNumber | 15427 | 14 | — | 0230-area.js |
| short | 15441 | 1 | — | 0230-area.js |
| numberPart | 15443 | 4 | — | 0230-area.js |
| splitRoots | 15448 | 8 | — | 0230-area.js |
| computeArea | 15459 | 11 | — | 0230-area.js |
| areaKey | 15471 | 4 | — | 0230-area.js |
| showAreaMode | 15475 | 7 | — | 0230-area.js |
| setAreaMode | 15482 | 11 | — | 0230-area.js |
| revealArea | 15494 | 9 | — | 0230-area.js |
| computeAreaOnly | 15504 | 75 | — | 0230-area.js |
| seriesY | 15581 | 11 | — | 0230-area.js |
| drawArea | 15592 | 88 | — | 0230-area.js |
| fmtK | 15681 | 5 | — | 0230-area.js |
| revState | 15687 | 4 | — | 0230-area.js |
| revUndoable | 15691 | 12 | — | 0230-area.js |
| revRestore | 15703 | 7 | — | 0230-area.js |
| revOpen | 15711 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15730 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15731 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15733 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15738 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15750 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15753 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15768 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15802 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15809 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15817 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15838 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15848 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15852 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15907 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15909 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16047 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16074 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16156 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16300 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16332 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16345 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16361 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16362 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16364 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16376 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16389 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16396 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16400 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16411 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16617 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16634 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16799 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16817 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16820 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16844 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16864 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16871 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16896 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16909 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16975 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17088 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17123 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17136 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17166 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17188 | 1 | — | 0260-volume.js |
| shapeTo3d | 17190 | 7 | — | 0260-volume.js |
| buildVolume3d | 17197 | 143 | — | 0260-volume.js |
| volumeAuto | 17342 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17354 | 6 | — | 0260-volume.js |
| drawSphere | 17362 | 26 | — | 0260-volume.js |
| clearVolume | 17389 | 8 | — | 0260-volume.js |
| setVolumeShade | 17399 | 15 | — | 0260-volume.js |
| solidNow | 17422 | 7 | — | 0260-volume.js |
| showSolidValues | 17429 | 17 | — | 0260-volume.js |
| solidRefresh | 17447 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17452 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17459 | 30 | — | 0260-volume.js |
| volumeSetup | 17490 | 10 | — | 0260-volume.js |
| realRegion | 17510 | 10 | — | 0260-volume.js |
| findRealRegion | 17520 | 58 | — | 0260-volume.js |
| signChanges | 17579 | 9 | — | 0260-volume.js |
| polar | 17588 | 1 | — | 0260-volume.js |
| regionExpr | 17591 | 6 | — | 0260-volume.js |
| regionNumeric | 17599 | 10 | — | 0260-volume.js |
| regionDigits | 17610 | 1 | — | 0260-volume.js |
| regionExact | 17616 | 1 | — | 0260-volume.js |
| regionIntegral | 17619 | 9 | — | 0260-volume.js |
| aboutValue | 17629 | 1 | — | 0260-volume.js |
| computeVolume | 17632 | 32 | — | 0260-volume.js |
| encOffer | 17667 | 9 | — | 0260-volume.js |
| computeSurface | 17678 | 64 | — | 0260-volume.js |
| encD | 17765 | 1 | — | 0260-volume.js |
| encGrid | 17767 | 5 | — | 0260-volume.js |
| encParts | 17773 | 22 | — | 0260-volume.js |
| encEdge | 17797 | 14 | — | 0260-volume.js |
| nearSimples | 17812 | 12 | — | 0260-volume.js |
| nearSimple | 17824 | 1 | — | 0260-volume.js |
| shiftSq | 17826 | 1 | — | 0260-volume.js |
| encValues | 17828 | 1 | — | 0260-volume.js |
| encRound | 17830 | 39 | — | 0260-volume.js |
| encRect | 17871 | 33 | — | 0260-volume.js |
| encSum | 17906 | 28 | — | 0260-volume.js |
| encNumeric | 17936 | 6 | — | 0260-volume.js |
| encText | 17943 | 12 | — | 0260-volume.js |
| encExpr | 17957 | 13 | — | 0260-volume.js |
| encIntegral | 17972 | 20 | — | 0260-volume.js |
| encRegion | 17995 | 34 | — | 0260-volume.js |
| computeEnclosed | 18030 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18120 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18121 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18134 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18146 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18167 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18169 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18269 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18342 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18359 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18359 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18361 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18368 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18383 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18391 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18397 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18431 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18441 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18453 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18537 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18543 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18552 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18625 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18627 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18636 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18661 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18692 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18758 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18778 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18791 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18802 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18803 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18809 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18859 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18860 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18866 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18890 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18899 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18930 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18937 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18940 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18947 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18965 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18969 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18993 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19000 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19005 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19006 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19190 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19203 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19253 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19261 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19277 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19311 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19329 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19330 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19337 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19343 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19355 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19360 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19375 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19394 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19415 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19465 | 10 | — | 0290-3d-plot-1.js |
| labText | 19476 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19479 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19480 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19491 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19506 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19511 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19530 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19545 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19574 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19576 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19578 | 1 | — | 0290-3d-plot-1.js |
| digits | 19580 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19590 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19594 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19601 | 29 | — | 0290-3d-plot-1.js |
| digText | 19631 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19640 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19642 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19644 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19648 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19660 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19740 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19749 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19765 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19772 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19945 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19972 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20001 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20022 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20034 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20047 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20060 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20118 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20121 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20150 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20228 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20259 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20300 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20345 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20352 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20358 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20367 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20372 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20378 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20379 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20380 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20384 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20385 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20386 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20394 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20446 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20470 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20527 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20557 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20588 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20612 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20619 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20674 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20681 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20892 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20911 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20954 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20957 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20958 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20960 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20964 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20970 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21085 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21134 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21154 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21289 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21302 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21359 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21480 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21645 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21688 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21888 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21909 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21911 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21922 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21941 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21972 | 1 | — | 0310-3d-plot-3.js |
| pp | 21974 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21977 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21984 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21994 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22001 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22039 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22079 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22087 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22094 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22124 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22126 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22133 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22150 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22164 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22239 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22354 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22424 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22453 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22506 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22531 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22590 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22602 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22854 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22858 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23641 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23654 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23675 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23706 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23926 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23927 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23929 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23938 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23939 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23941 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23944 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23945 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23951 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23962 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23963 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23976 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24009 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24023 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24043 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24066 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24090 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24111 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24126 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24146 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24172 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24182 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24206 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24219 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24245 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24782 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24788 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24790 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24809 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24867 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24871 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24877 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24885 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24897 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25101 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25104 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25107 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25108 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25109 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25135 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25142 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25154 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25163 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25183 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25206 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25212 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25216 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25235 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25273 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25317 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25351 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25353 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25354 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25360 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25362 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25374 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25387 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25399 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25410 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25429 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25442 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25464 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25471 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25483 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25488 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25533 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25561 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25576 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25613 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25681 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25901 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25926 | 14 | — | 0380-user-definitions.js |
| noteNames | 25941 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25957 | 27 | — | 0380-user-definitions.js |
| renameDef | 25988 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25997 | 1 | — | 0380-user-definitions.js |
| openDefs | 25998 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26146 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26154 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26173 | 9 | — | 0390-exchange-rates.js |
| openRates | 26182 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26216 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26226 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26227 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26236 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26247 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26257 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26301 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26322 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26334 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26347 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26360 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26361 | 28 | — | 0400-history-search-selection.js |
| selKey | 26394 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26395 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26419 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26444 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26452 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26481 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26489 | 12 | — | 0400-history-search-selection.js |
| selMore | 26501 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26574 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26579 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26591 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26592 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26608 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26617 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26642 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26667 | 12 | — | 0410-memory-keys.js |
| showMemory | 26679 | 6 | — | 0410-memory-keys.js |
| memOp | 26691 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26708 | 3 | — | 0410-memory-keys.js |
| memAdd | 26711 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26762 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26779 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26789 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26795 | 5 | — | 0420-what-is-new.js |
| closeNews | 26802 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26803 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26848 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26871 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26872 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26875 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26886 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26888 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26917 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26927 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26932 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26941 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26991 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26993 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27009 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27018 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27027 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27045 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27067 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27085 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27094 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27111 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27114 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27120 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27129 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27139 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27150 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27174 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27195 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27196 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27210 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27216 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27222 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27237 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27341 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27348 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27376 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27382 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27391 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27398 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27407 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27412 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27417 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27418 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27419 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27428 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27433 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27444 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27451 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27475 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27478 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27495 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27526 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27533 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27536 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27539 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27543 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27554 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27573 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27792 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27810 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27812 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27820 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27823 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27832 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27839 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27846 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27874 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27875 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27879 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27891 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27905 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27967 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28000 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28091 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28104 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28137 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28200 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28202 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28238 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28271 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28284 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28298 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28359 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28369 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28379 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28482 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28557 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28607 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28680 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28720 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28725 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28731 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28789 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28796 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28798 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28818 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28819 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28820 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28822 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28825 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28826 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28872 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28887 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28891 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28897 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28903 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28949 | 1 | — | 0450-conversion.js |
| fuelFrom | 28950 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28953 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28972 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28974 | 5 | — | 0460-statistics-1.js |
| statNum | 28980 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28995 | 5 | — | 0460-statistics-1.js |
| statVal | 29004 | 4 | — | 0460-statistics-1.js |
| statPlain | 29016 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29027 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29039 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29051 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29064 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29071 | 4 | — | 0460-statistics-1.js |
| statMedian | 29081 | 1 | — | 0460-statistics-1.js |
| statSum | 29085 | 5 | — | 0460-statistics-1.js |
| statOne | 29091 | 17 | — | 0460-statistics-1.js |
| allSame | 29111 | 1 | — | 0460-statistics-1.js |
| statLine | 29114 | 17 | — | 0460-statistics-1.js |
| statR2 | 29133 | 10 | — | 0460-statistics-1.js |
| statModels | 29144 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29263 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29273 | 14 | — | 0460-statistics-1.js |
| slipKey | 29315 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29317 | 155 | — | 0460-statistics-1.js |
| importDecode | 29487 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29504 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29525 | 7 | — | 0460-statistics-1.js |
| importParse | 29533 | 33 | — | 0460-statistics-1.js |
| importFailText | 29566 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29577 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29592 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29667 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29691 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29697 | 2 | — | 0460-statistics-1.js |
| noteWord | 29701 | 1 | — | 0460-statistics-1.js |
| noteUses | 29703 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29717 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30393 | 9 | — | 0460-statistics-1.js |
| DISTS | 30403 | 7 | — | 0460-statistics-1.js |
| distCheck | 30412 | 7 | — | 0460-statistics-1.js |
| distPdf | 30420 | 14 | — | 0460-statistics-1.js |
| distMoments | 30455 | 7 | — | 0470-statistics-2.js |
| distRange | 30462 | 8 | — | 0470-statistics-2.js |
| distExpr | 30476 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30493 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30536 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30564 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30580 | 8 | — | 0470-statistics-2.js |
| tickNum | 30588 | 1 | — | 0470-statistics-2.js |
| binStep | 30592 | 10 | — | 0470-statistics-2.js |
| statPoly | 30603 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30624 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30626 | 1 | — | 0470-statistics-2.js |
| statsNow | 30632 | 1 | — | 0470-statistics-2.js |
| statsWith | 30639 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30651 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30674 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30688 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31426 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31813 | 1 | — | 0480-tools-1.js |
| toolMatches | 31814 | 6 | — | 0480-tools-1.js |
| toolTexts | 31825 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31838 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31847 | 4 | — | 0480-tools-1.js |
| toolMoment | 31856 | 1 | — | 0480-tools-1.js |
| toolCopy | 31857 | 1 | — | 0480-tools-1.js |
| toolKeep | 31858 | 1 | — | 0480-tools-1.js |
| toolMemo | 31860 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31861 | 1 | — | 0480-tools-1.js |
| itApi | 31862 | 8 | — | 0480-tools-1.js |
| loadCAD | 31871 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31877 | 4 | — | 0480-tools-1.js |
| cadApi | 31881 | 12 | — | 0480-tools-1.js |
| openCAD | 31893 | 4 | — | 0480-tools-1.js |
| pickCad | 31899 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31924 | 8 | — | 0480-tools-1.js |
| cadArrived | 31932 | 26 | — | 0480-tools-1.js |
| loadAR | 31959 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31962 | 4 | — | 0480-tools-1.js |
| arApi | 31968 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31975 | 3 | — | 0480-tools-1.js |
| loadTech | 31981 | 4 | — | 0480-tools-1.js |
| jsonOf | 31985 | 1 | — | 0480-tools-1.js |
| techApi | 31986 | 23 | — | 0480-tools-1.js |
| openTech | 32009 | 3 | — | 0480-tools-1.js |
| addToolLine | 32014 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32028 | 1 | — | 0480-tools-1.js |
| itKindOf | 32033 | 15 | — | 0480-tools-1.js |
| itWork | 32048 | 4 | — | 0480-tools-1.js |
| itPreview | 32053 | 8 | — | 0480-tools-1.js |
| itCommit | 32062 | 8 | — | 0480-tools-1.js |
| updateItBand | 32073 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32089 | 3 | — | 0480-tools-1.js |
| useTool | 32092 | 11 | — | 0480-tools-1.js |
| toolRow | 32103 | 5 | — | 0480-tools-1.js |
| openTools | 32108 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32174 | 2 | — | 0480-tools-1.js |
| PV | 32177 | 23 | — | 0480-tools-1.js |
| PHYS | 32202 | 144 | — | 0480-tools-1.js |
| sigDigits | 32347 | 8 | — | 0480-tools-1.js |
| sigRound | 32357 | 13 | — | 0480-tools-1.js |
| unitShow | 32371 | 1 | — | 0480-tools-1.js |
| supNum | 32372 | 1 | — | 0480-tools-1.js |
| unitDim | 32375 | 8 | — | 0480-tools-1.js |
| physValue | 32385 | 14 | — | 0480-tools-1.js |
| physParse | 32400 | 6 | — | 0480-tools-1.js |
| physSolve | 32407 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32448 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32649 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32650 | 1 | — | 0480-tools-1.js |
| prRng | 32653 | 5 | — | 0480-tools-1.js |
| prGcd | 32658 | 1 | — | 0480-tools-1.js |
| prQ | 32659 | 1 | — | 0480-tools-1.js |
| prQtext | 32660 | 1 | — | 0480-tools-1.js |
| prPoly | 32663 | 9 | — | 0480-tools-1.js |
| prMake | 32673 | 75 | — | 0480-tools-1.js |
| prSteps | 32749 | 1 | — | 0480-tools-1.js |
| prAsk | 32750 | 6 | — | 0480-tools-1.js |
| prAnswer | 32757 | 8 | — | 0480-tools-1.js |
| prParts | 32766 | 7 | — | 0480-tools-1.js |
| prJudge | 32774 | 23 | — | 0480-tools-1.js |
| prHint | 32798 | 11 | — | 0480-tools-1.js |
| prRedo | 32809 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32810 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32811 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32815 | 2 | — | 0480-tools-1.js |
| prIsIT | 32817 | 1 | — | 0480-tools-1.js |
| prSub | 32818 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32819 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32820 | 76 | — | 0480-tools-1.js |
| prAskIT | 32896 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32922 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32934 | 18 | — | 0480-tools-1.js |
| prHintIT | 32953 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32981 | 32 | — | 0480-tools-1.js |
| itGoName | 33129 | 6 | — | 0490-tools-2.js |
| itGo | 33135 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33140 | 23 | — | 0490-tools-2.js |
| openITIndex | 33163 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33177 | 13 | — | 0490-tools-2.js |
| prPrint | 33190 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33200 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33310 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33394 | 1 | — | 0490-tools-2.js |
| cardOf | 33403 | 1 | — | 0490-tools-2.js |
| levelName | 33404 | 1 | — | 0490-tools-2.js |
| openLearn | 33405 | 30 | — | 0490-tools-2.js |
| cardGraph | 33436 | 34 | — | 0490-tools-2.js |
| cardExample | 33474 | 18 | — | 0490-tools-2.js |
| cardSection | 33492 | 1 | — | 0490-tools-2.js |
| symLearned | 33509 | 1 | — | 0490-tools-2.js |
| symDictInto | 33510 | 26 | — | 0490-tools-2.js |
| symExample | 33540 | 7 | — | 0490-tools-2.js |
| symSlider | 33548 | 25 | — | 0490-tools-2.js |
| openSymCard | 33574 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33601 | 33 | — | 0490-tools-2.js |
| openCard | 33635 | 34 | — | 0490-tools-2.js |
| autoArgs | 33670 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33680 | 27 | — | 0490-tools-2.js |
| keyWhere | 33711 | 8 | — | 0490-tools-2.js |
| howShown | 33719 | 1 | — | 0490-tools-2.js |
| howGo | 33720 | 1 | — | 0490-tools-2.js |
| howRow | 33721 | 9 | — | 0490-tools-2.js |
| cardForLine | 33731 | 24 | — | 0490-tools-2.js |
| cardKeys | 33756 | 1 | — | 0490-tools-2.js |
| cardHow | 33761 | 7 | — | 0490-tools-2.js |
| lsE | 33769 | 1 | — | 0490-tools-2.js |
| lsS | 33770 | 1 | — | 0490-tools-2.js |
| lessonFill | 33781 | 10 | — | 0490-tools-2.js |
| prHow | 33792 | 1 | — | 0490-tools-2.js |
| unitSheet | 33795 | 10 | — | 0490-tools-2.js |
| newestLine | 33808 | 1 | — | 0490-tools-2.js |
| openToolId | 33809 | 1 | — | 0490-tools-2.js |
| open3dTry | 33810 | 7 | — | 0490-tools-2.js |
| needLine | 33817 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33818 | 36 | — | 0490-tools-2.js |
| openAppCard | 33854 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33873 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33878 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33886 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33898 | 8 | — | 0500-lists.js |
| openLists | 33906 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33916 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33983 | 2 | — | 0510-result-actions.js |
| copyActs | 33985 | 1 | — | 0510-result-actions.js |
| valueSheet | 33986 | 6 | — | 0510-result-actions.js |
| resultSheet | 34000 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34013 | 7 | — | 0510-result-actions.js |
| keepResult | 34027 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34200 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34405 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34442 | 11 | — | 0520-settings.js |
| fitBar | 34459 | 8 | — | 0520-settings.js |
| fitEntry | 34477 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34493 | 10 | — | 0520-settings.js |
| precisionSheet | 34504 | 14 | — | 0520-settings.js |
| cycle | 34518 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34544 | 5 | — | 0530-about.js |
| shareApp | 34550 | 6 | — | 0530-about.js |
| sendFeedback | 34558 | 9 | — | 0530-about.js |
| openAbout | 34567 | 51 | — | 0530-about.js |
| loadLicenses | 34619 | 10 | — | 0530-about.js |
| openLicenses | 34629 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34659 | 1 | — | 0540-pro.js |
| proPrompt | 34665 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34702 | 5 | — | 0540-pro.js |
| openTerms | 34710 | 1 | — | 0540-pro.js |
| cautionLine | 34716 | 4 | — | 0540-pro.js |
| joinSentences | 34721 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34726 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34738 | 1 | — | 0540-pro.js |
| PRO_LINE | 34740 | 24 | — | 0540-pro.js |
| PRO_INFO | 34765 | 32 | — | 0540-pro.js |
| proFeatures | 34801 | 7 | — | 0540-pro.js |
| proIco | 34831 | 6 | — | 0540-pro.js |
| freeFeatures | 34838 | 6 | — | 0540-pro.js |
| openPro | 34844 | 7 | — | 0540-pro.js |
| proStrip | 34855 | 18 | — | 0540-pro.js |
| fillPro | 34873 | 78 | — | 0540-pro.js |
| buyPro | 34951 | 4 | — | 0540-pro.js |
| restorePro | 34955 | 5 | — | 0540-pro.js |
| proChanged | 34961 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34977 | 30 | — | 0550-export.js |
| plainNumber | 35012 | 4 | — | 0550-export.js |
| clearHistImport | 35024 | 4 | histImport | 0550-export.js |
| importHistory | 35028 | 6 | histImport | 0550-export.js |
| csvContext | 35049 | 6 | — | 0550-export.js |
| readContext | 35055 | 13 | — | 0550-export.js |
| mapSnapshot | 35068 | 1 | — | 0550-export.js |
| fitFormOk | 35073 | 1 | — | 0550-export.js |
| histArith | 35079 | 28 | — | 0550-export.js |
| histValueOk | 35107 | 1 | — | 0550-export.js |
| histDec | 35115 | 1 | — | 0550-export.js |
| histKindCell | 35123 | 1 | — | 0550-export.js |
| histValueCell | 35130 | 1 | — | 0550-export.js |
| histSolFits | 35133 | 9 | — | 0550-export.js |
| histValueFits | 35145 | 21 | — | 0550-export.js |
| histToolFromFile | 35170 | 15 | — | 0550-export.js |
| histKeyExpr | 35186 | 1 | — | 0550-export.js |
| histFromComma | 35188 | 7 | — | 0550-export.js |
| histFromFile | 35199 | 6 | — | 0550-export.js |
| histExprFromFile | 35208 | 4 | — | 0550-export.js |
| histMinute | 35214 | 1 | — | 0550-export.js |
| histFileSame | 35227 | 23 | — | 0550-export.js |
| histAnswerKey | 35253 | 6 | — | 0550-export.js |
| histSameLine | 35262 | 2 | — | 0550-export.js |
| renumberRead | 35268 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35283 | 6 | — | 0550-export.js |
| parseHistoryFile | 35290 | 91 | — | 0550-export.js |
| histCsvKey | 35406 | 1 | — | 0550-export.js |
| readHistoryFile | 35415 | 85 | histPinned | 0550-export.js |
| historyFileText | 35504 | 1 | — | 0550-export.js |
| exportHistory | 35507 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35538 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35543 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35551 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35561 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35567 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35576 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35594 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35624 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35647 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35654 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35689 | 7 | — | 0570-back-pause.js |
| resetKeys | 35700 | 5 | — | 0570-back-pause.js |
| resetSheet | 35705 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35730 | 12 | — | 0570-back-pause.js |
| undoReady | 35744 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35748 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35750 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35753 | 7 | — | 0570-back-pause.js |
| resetAll | 35760 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35790 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35799 | 23 | — | 0570-back-pause.js |
| defsOf | 35822 | 1 | — | 0570-back-pause.js |
| namesGone | 35824 | 10 | — | 0570-back-pause.js |
| putBackLater | 35837 | 7 | — | 0570-back-pause.js |
| lostSheet | 35846 | 10 | — | 0570-back-pause.js |
| resetUndo | 35856 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35917 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35926 | 4 | — | 0570-back-pause.js |
| plainObj | 35930 | 1 | — | 0570-back-pause.js |
| keptInner | 35932 | 1 | — | 0570-back-pause.js |
| nameOk | 35934 | 1 | — | 0570-back-pause.js |
| textOk | 35935 | 1 | — | 0570-back-pause.js |
| defVarOk | 35936 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35937 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35940 | 2 | — | 0570-back-pause.js |
| backupValue | 35943 | 57 | — | 0570-back-pause.js |
| backupCheck | 36003 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36052 | 4 | — | 0570-back-pause.js |
| utf8Size | 36077 | 10 | — | 0570-back-pause.js |
| megabytes | 36087 | 1 | — | 0570-back-pause.js |
| groupedInt | 36088 | 1 | — | 0570-back-pause.js |
| backupOver | 36090 | 35 | — | 0570-back-pause.js |
| backupData | 36126 | 24 | — | 0570-back-pause.js |
| backupExport | 36150 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36187 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36201 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36219 | 13 | — | 0570-back-pause.js |
| backupArrived | 36233 | 7 | — | 0570-back-pause.js |
| backupSheet | 36241 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36271 | 1 | — | 0570-back-pause.js |
| defineEach | 36273 | 12 | — | 0570-back-pause.js |
| backupApply | 36285 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36336 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36337 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36370 | 3 | — | 0580-boot.js |
| activeSkin | 36373 | 1 | — | 0580-boot.js |
| skinFace | 36375 | 6 | — | 0580-boot.js |
| openSettingAt | 36382 | 8 | — | 0580-boot.js |
| openThemes | 36391 | 5 | — | 0580-boot.js |
| closeSkinTip | 36401 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36402 | 21 | skinTip | 0580-boot.js |
| tellBars | 36426 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36436 | 7 | — | 0580-boot.js |
| addKeyHint | 36444 | 4 | — | 0580-boot.js |
| syncKeyHints | 36448 | 6 | — | 0580-boot.js |
| fitKeyHints | 36456 | 13 | — | 0580-boot.js |
| applyTheme | 36470 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36501 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36525 | 20 | — | 0580-boot.js |
| chooseLanguage | 36548 | 5 | — | 0580-boot.js |
| langAutoLabel | 36554 | 5 | — | 0580-boot.js |
| langAutoNote | 36559 | 1 | — | 0580-boot.js |
| setLanguage | 36560 | 25 | — | 0580-boot.js |
| boot | 36609 | 28 | — | 0580-boot.js |
| startupMark | 36642 | 8 | — | 0580-boot.js |
| startEngine | 36650 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
