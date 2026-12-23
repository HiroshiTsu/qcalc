# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,631、ページの関数の一番上の関数 1,605、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22779 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30609 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29638 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24166 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5173 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22523 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25602 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27494 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34124 | 205 | settings | 0520-settings.js |
| openPlot | 13418 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16333 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24818 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21609 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32369 | 193 | tools | 0480-tools-1.js |
| openWhole | 8879 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18927 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31347 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20602 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19693 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16556 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21401 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29238 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11163 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25919 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32123 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17119 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16078 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15831 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14117 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21075 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11325 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1697 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2689 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27728 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10609 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1704 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2194 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2430 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26093 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8009 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2654 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26221 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29511 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1701 | 46 | 2 | keepLine, releaseKept |
| histSel | 1679 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1706 | 7 | 2 | liveCell, liveCellOff |
| page | 1988 | 7 | 2 | setPage, settingsChanged |
| sugData | 12241 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36259 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1679 | 4 | 2 | closeNews, showNews |
| memory | 1681 | 4 | 2 | memAdd, memOp |
| fromBand | 1707 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5150 | 3 | 2 | commit, commitWork |
| stopping | 5150 | 3 | 2 | commit, commitWork |
| skinTip | 36324 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1679 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1706 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1777 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1705 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5150 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11698 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12241 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34945 | 1 | 2 | clearHistImport, importHistory |
| S | 808 | 81 | 1 | openSettings |
| NF | 879 | 45 | 1 | applyNumFmt |
| commaMode | 879 | 35 | 1 | applyNumFmt |
| engineReady | 3249 | 11 | 1 | startEngine |
| ansNos | 1581 | 9 | 1 | setAnsNos |
| PRO | 1130 | 6 | 1 | proChanged |
| keysFolded | 2238 | 6 | 1 | foldKeys |
| dualKeys | 2194 | 5 | 1 | applyDualKeys |
| histTouching | 1720 | 4 | 1 | histTouchEnd |
| rpnKeys | 2147 | 4 | 1 | buildKeypad |
| digitsSeen | 26938 | 4 | 1 | digitsMark |
| histReveal | 1710 | 3 | 1 | revealHistLine |
| pinch | 1837 | 3 | 1 | bindPinch |
| engineName | 34458 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 551 | 2 | 1 | setAnsFromPage |
| liveRes | 1705 | 2 | 1 | showPreview |
| progEl | 2366 | 2 | 1 | progBand |
| previewTimer | 3249 | 2 | 1 | exprChanged |
| busyTimer | 5150 | 2 | 1 | commitWork |
| flashTimer | 5448 | 2 | 1 | flashRecorded |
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
| ansNowAt | 1630 | 6 | — | 0070-history.js |
| toAsk | 1651 | 1 | — | 0070-history.js |
| askUses | 1652 | 16 | — | 0070-history.js |
| saveHistoryNow | 1669 | 1 | — | 0070-history.js |
| trimHistory | 1672 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1731 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1737 | 1 | — | 0080-elements-1.js |
| histUser | 1738 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1739 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1765 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1780 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1791 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1813 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1819 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1838 | 1 | — | 0080-elements-1.js |
| pinchApply | 1841 | 9 | — | 0080-elements-1.js |
| freezeLong | 1854 | 9 | — | 0080-elements-1.js |
| thawLong | 1863 | 1 | — | 0080-elements-1.js |
| bindPinch | 1864 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1974 | 1 | — | 0080-elements-1.js |
| makeKey | 2013 | 44 | — | 0080-elements-1.js |
| bindPress | 2060 | 26 | — | 0080-elements-1.js |
| openVarPop | 2089 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2103 | 1 | — | 0080-elements-1.js |
| symPage | 2107 | 23 | — | 0080-elements-1.js |
| symFields | 2131 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2148 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2196 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2219 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2220 | 12 | — | 0080-elements-1.js |
| foldKeys | 2239 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2255 | 35 | — | 0080-elements-1.js |
| setPage | 2290 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2303 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2316 | 9 | — | 0080-elements-1.js |
| progOn | 2336 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2337 | 4 | — | 0080-elements-1.js |
| progType | 2342 | 7 | — | 0080-elements-1.js |
| progInt | 2350 | 5 | — | 0080-elements-1.js |
| progParts | 2355 | 11 | — | 0080-elements-1.js |
| progBand | 2367 | 10 | progEl | 0080-elements-1.js |
| progSave | 2377 | 1 | — | 0080-elements-1.js |
| rpnClean | 2393 | 10 | — | 0080-elements-1.js |
| rpnItem | 2404 | 8 | — | 0080-elements-1.js |
| rpnLine | 2413 | 1 | — | 0080-elements-1.js |
| rpnFill | 2415 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2422 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2429 | 1 | — | 0080-elements-1.js |
| rpnSave | 2431 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2432 | 1 | — | 0080-elements-1.js |
| rpnKey | 2436 | 7 | — | 0080-elements-1.js |
| rpnArg | 2446 | 14 | — | 0080-elements-1.js |
| rpnWork | 2463 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2473 | 1 | — | 0080-elements-1.js |
| rpnTake | 2474 | 15 | — | 0080-elements-1.js |
| rpnOp | 2489 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2514 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2525 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2536 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2542 | 7 | — | 0080-elements-1.js |
| rpnShown | 2553 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2566 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2597 | 6 | — | 0080-elements-1.js |
| progRefresh | 2604 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2609 | 37 | — | 0080-elements-1.js |
| offerUndo | 2655 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2660 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2678 | 8 | — | 0080-elements-1.js |
| tgt | 2690 | 1 | — | 0080-elements-1.js |
| targetChanged | 2691 | 1 | — | 0080-elements-1.js |
| boxSelected | 2693 | 1 | — | 0080-elements-1.js |
| insert | 2694 | 32 | — | 0080-elements-1.js |
| naturalKey | 2731 | 17 | — | 0080-elements-1.js |
| naturalMove | 2750 | 11 | — | 0080-elements-1.js |
| mlOn | 2768 | 1 | — | 0080-elements-1.js |
| mlSetup | 2779 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2808 | 1 | — | 0080-elements-1.js |
| mlFromField | 2811 | 12 | — | 0080-elements-1.js |
| mlChanged | 2824 | 12 | — | 0080-elements-1.js |
| mlWords | 2837 | 5 | — | 0080-elements-1.js |
| mlTeX | 2847 | 15 | — | 0080-elements-1.js |
| mlInsert | 2863 | 11 | — | 0080-elements-1.js |
| mlAction | 2875 | 9 | — | 0080-elements-1.js |
| action | 2884 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2974 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3092 | 14 | — | 0080-elements-1.js |
| autosize | 3106 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3128 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3135 | 15 | — | 0080-elements-1.js |
| revealX | 3150 | 15 | — | 0080-elements-1.js |
| focusExpr | 3165 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3183 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3216 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3232 | 7 | — | 0090-elements-2.js |
| normalizeField | 3239 | 7 | — | 0090-elements-2.js |
| noteField | 3256 | 9 | — | 0090-elements-2.js |
| stepField | 3265 | 13 | — | 0090-elements-2.js |
| syncTyping | 3280 | 1 | — | 0090-elements-2.js |
| exprChanged | 3281 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3302 | 1 | — | 0090-elements-2.js |
| asRead | 3303 | 1 | — | 0090-elements-2.js |
| treeProblem | 3305 | 16 | — | 0090-elements-2.js |
| isOpen | 3322 | 1 | — | 0090-elements-2.js |
| updateMathView | 3326 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3356 | 8 | — | 0090-elements-2.js |
| mathMarks | 3367 | 9 | — | 0090-elements-2.js |
| naturalSource | 3379 | 8 | — | 0090-elements-2.js |
| revealAt | 3387 | 10 | — | 0090-elements-2.js |
| revealIn | 3398 | 5 | — | 0090-elements-2.js |
| inputNotes | 3435 | 74 | — | 0090-elements-2.js |
| withNotes | 3511 | 10 | — | 0090-elements-2.js |
| previewFor | 3523 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3548 | 9 | — | 0090-elements-2.js |
| previewRefs | 3560 | 9 | — | 0090-elements-2.js |
| runPreview | 3569 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3606 | 16 | — | 0090-elements-2.js |
| shownText | 3623 | 6 | — | 0090-elements-2.js |
| displayResult | 3629 | 6 | — | 0090-elements-2.js |
| copyResultText | 3637 | 5 | — | 0090-elements-2.js |
| latexOf | 3645 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3679 | 20 | — | 0090-elements-2.js |
| ungroupText | 3701 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3707 | 4 | — | 0090-elements-2.js |
| resultText | 3711 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3722 | 40 | — | 0090-elements-2.js |
| supText | 3775 | 1 | — | 0090-elements-2.js |
| topApprox | 3777 | 13 | — | 0090-elements-2.js |
| resultLines | 3791 | 7 | — | 0090-elements-2.js |
| hasUnits | 3799 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3805 | 7 | — | 0090-elements-2.js |
| numberNodes | 3815 | 41 | — | 0090-elements-2.js |
| plainInto | 3857 | 14 | — | 0090-elements-2.js |
| groupText | 3877 | 14 | — | 0090-elements-2.js |
| mathWords | 3895 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3959 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3990 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4027 | 7 | — | 0090-elements-2.js |
| showResult | 4034 | 20 | — | 0090-elements-2.js |
| showReply | 4054 | 1 | — | 0090-elements-2.js |
| fitLines | 4057 | 27 | — | 0090-elements-2.js |
| isMathWord | 4087 | 1 | — | 0090-elements-2.js |
| mathResult | 4090 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4230 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4231 | 6 | — | 0090-elements-2.js |
| localMessage | 4237 | 13 | — | 0090-elements-2.js |
| sayable | 4258 | 1 | — | 0090-elements-2.js |
| POLE | 4259 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4260 | 1 | — | 0090-elements-2.js |
| typedCall | 4262 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4266 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4277 | 1 | — | 0100-giac-1.js |
| casKind | 4281 | 4 | — | 0100-giac-1.js |
| lateReply | 4285 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4287 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4298 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4299 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4309 | 7 | — | 0100-giac-1.js |
| casHint | 4317 | 13 | — | 0100-giac-1.js |
| casLoad | 4333 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4337 | 9 | — | 0100-giac-1.js |
| casFailText | 4348 | 1 | — | 0100-giac-1.js |
| casPlain | 4355 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4356 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4361 | 6 | — | 0100-giac-1.js |
| casSame | 4369 | 5 | — | 0100-giac-1.js |
| casNum | 4390 | 7 | — | 0100-giac-1.js |
| casClose | 4399 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4403 | 1 | — | 0100-giac-1.js |
| listOf | 4404 | 1 | — | 0100-giac-1.js |
| casCheck | 4405 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4512 | 4 | — | 0100-giac-1.js |
| casDefinite | 4521 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4573 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4603 | 21 | — | 0100-giac-1.js |
| topSplit | 4625 | 9 | — | 0100-giac-1.js |
| casAngled | 4639 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4645 | 12 | — | 0100-giac-1.js |
| casSigned | 4660 | 9 | — | 0100-giac-1.js |
| casTry | 4669 | 132 | casUsed | 0100-giac-1.js |
| withGiac | 4806 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4827 | 64 | — | 0100-giac-1.js |
| whyNone | 4892 | 6 | — | 0100-giac-1.js |
| topArgs | 4899 | 10 | — | 0100-giac-1.js |
| orderNote | 4913 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4916 | 1 | — | 0100-giac-1.js |
| engineForm | 4917 | 1 | — | 0100-giac-1.js |
| exactAgain | 4928 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4939 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4977 | 15 | — | 0100-giac-1.js |
| quantityName | 4992 | 1 | — | 0100-giac-1.js |
| dimText | 4994 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5006 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5011 | 25 | — | 0100-giac-1.js |
| showPreview | 5044 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5056 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5057 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5058 | 36 | — | 0100-giac-1.js |
| inchHint | 5097 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5108 | 1 | — | 0100-giac-1.js |
| symbolNote | 5111 | 20 | — | 0100-giac-1.js |
| inchNote | 5131 | 11 | — | 0100-giac-1.js |
| cutMessage | 5143 | 6 | — | 0100-giac-1.js |
| commit | 5161 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5173 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5442 | 1 | — | 0100-giac-1.js |
| keptStale | 5443 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5445 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5449 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5456 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5500 | 19 | — | 0100-giac-1.js |
| releaseKept | 5521 | 31 | kept | 0100-giac-1.js |
| keptCut | 5558 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5606 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5630 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5640 | 16 | — | 0100-giac-1.js |
| definitionMade | 5656 | 30 | — | 0100-giac-1.js |
| setInput | 5686 | 11 | — | 0100-giac-1.js |
| hasAns | 5703 | 1 | — | 0110-giac-2.js |
| ansResolved | 5704 | 14 | — | 0110-giac-2.js |
| ansAgain | 5723 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5747 | 7 | — | 0110-giac-2.js |
| announce | 5779 | 7 | — | 0110-giac-2.js |
| formBoxes | 5812 | 1 | — | 0110-giac-2.js |
| cfRow | 5814 | 1 | — | 0110-giac-2.js |
| cfCol | 5815 | 1 | — | 0110-giac-2.js |
| cfOp | 5816 | 1 | — | 0110-giac-2.js |
| cfBig | 5817 | 1 | — | 0110-giac-2.js |
| cfT | 5818 | 1 | — | 0110-giac-2.js |
| cfLbl | 5819 | 1 | — | 0110-giac-2.js |
| textWidth | 5919 | 1 | — | 0110-giac-2.js |
| cfTeX | 5921 | 1 | — | 0110-giac-2.js |
| renderTeX | 5922 | 4 | — | 0110-giac-2.js |
| scanBox | 5930 | 11 | — | 0110-giac-2.js |
| boxText | 5942 | 5 | — | 0110-giac-2.js |
| isName | 5947 | 1 | — | 0110-giac-2.js |
| asUnknown | 5950 | 5 | — | 0110-giac-2.js |
| formUnknown | 5958 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5960 | 9 | — | 0110-giac-2.js |
| formVar | 5970 | 5 | — | 0110-giac-2.js |
| formValue | 5975 | 10 | — | 0110-giac-2.js |
| eqNames | 5986 | 4 | — | 0110-giac-2.js |
| countEq | 5990 | 1 | — | 0110-giac-2.js |
| formProblems | 5992 | 36 | — | 0110-giac-2.js |
| formMissing | 6029 | 9 | — | 0110-giac-2.js |
| openForm | 6039 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6162 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6224 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6248 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6298 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6302 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6337 | 7 | — | 0110-giac-2.js |
| showCellPos | 6344 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6349 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6377 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6387 | 1 | — | 0110-giac-2.js |
| buildEquations | 6388 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6422 | 2 | — | 0110-giac-2.js |
| removeEquation | 6424 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6435 | 6 | — | 0110-giac-2.js |
| eqSide | 6442 | 5 | — | 0110-giac-2.js |
| solveExpr | 6447 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6461 | 4 | — | 0110-giac-2.js |
| closeForm | 6465 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6477 | 4 | — | 0110-giac-2.js |
| focusBox | 6484 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6493 | 11 | — | 0110-giac-2.js |
| formEnter | 6507 | 17 | — | 0110-giac-2.js |
| formChanged | 6524 | 68 | — | 0110-giac-2.js |
| revealResult | 6596 | 14 | — | 0110-giac-2.js |
| formInsert | 6611 | 17 | — | 0110-giac-2.js |
| formCalculate | 6628 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6661 | 8 | — | 0110-giac-2.js |
| formRestore | 6669 | 8 | — | 0110-giac-2.js |
| formRemember | 6678 | 19 | — | 0110-giac-2.js |
| keepDraft | 6700 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6705 | 5 | — | 0110-giac-2.js |
| formStep | 6711 | 14 | — | 0110-giac-2.js |
| formClear | 6725 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6736 | 23 | — | 0110-giac-2.js |
| matrixCells | 6760 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6770 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6783 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6800 | 11 | — | 0110-giac-2.js |
| pasteValue | 6813 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6821 | 10 | — | 0110-giac-2.js |
| pastedValues | 6832 | 12 | — | 0110-giac-2.js |
| pasteText | 6846 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6852 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6919 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6928 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6957 | 27 | — | 0110-giac-2.js |
| parseBlock | 6984 | 17 | — | 0110-giac-2.js |
| formPaste | 7001 | 42 | — | 0110-giac-2.js |
| splitTop | 7045 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7056 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7099 | 9 | — | 0110-giac-2.js |
| hasX | 7114 | 1 | — | 0110-giac-2.js |
| r6 | 7115 | 1 | — | 0110-giac-2.js |
| eqVars | 7116 | 4 | — | 0110-giac-2.js |
| formGraphable | 7120 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7140 | 12 | — | 0110-giac-2.js |
| around | 7152 | 1 | — | 0110-giac-2.js |
| pairText | 7153 | 1 | — | 0110-giac-2.js |
| formGraph | 7154 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7238 | 11 | — | 0120-giac-3.js |
| plotSystem | 7250 | 15 | — | 0120-giac-3.js |
| matrixRows | 7276 | 15 | — | 0120-giac-3.js |
| graphRoute | 7291 | 32 | — | 0120-giac-3.js |
| graphOf | 7323 | 23 | — | 0120-giac-3.js |
| graphLabel | 7347 | 2 | — | 0120-giac-3.js |
| plottable | 7354 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7363 | 1 | — | 0120-giac-3.js |
| beforeClose | 7365 | 4 | — | 0120-giac-3.js |
| selectBox | 7371 | 17 | — | 0120-giac-3.js |
| firstPart | 7390 | 1 | — | 0120-giac-3.js |
| referenceParts | 7404 | 1 | — | 0120-giac-3.js |
| referenceText | 7405 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7406 | 1 | — | 0120-giac-3.js |
| lineRefs | 7408 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7409 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7436 | 26 | — | 0120-giac-3.js |
| expandHistRefs | 7463 | 1 | — | 0120-giac-3.js |
| rowValue | 7494 | 8 | — | 0120-giac-3.js |
| insertText | 7505 | 1 | — | 0120-giac-3.js |
| wrapValue | 7506 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7509 | 7 | — | 0120-giac-3.js |
| roundHowText | 7517 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7523 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7529 | 1 | — | 0120-giac-3.js |
| sureZeros | 7534 | 5 | — | 0120-giac-3.js |
| farFrom | 7540 | 8 | — | 0120-giac-3.js |
| halfUlp | 7549 | 1 | — | 0120-giac-3.js |
| keptValue | 7557 | 7 | — | 0120-giac-3.js |
| applyUnc | 7566 | 1 | — | 0120-giac-3.js |
| settlePM | 7571 | 1 | — | 0120-giac-3.js |
| settleUnc | 7576 | 22 | — | 0120-giac-3.js |
| pmRight | 7615 | 1 | — | 0120-giac-3.js |
| lossKind | 7616 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7631 | 1 | — | 0120-giac-3.js |
| lossFound | 7634 | 18 | — | 0120-giac-3.js |
| settleLoss | 7654 | 34 | — | 0120-giac-3.js |
| lossPreview | 7690 | 6 | — | 0120-giac-3.js |
| decParts | 7698 | 1 | — | 0120-giac-3.js |
| sigDigits | 7700 | 1 | — | 0120-giac-3.js |
| roundSig | 7702 | 1 | — | 0120-giac-3.js |
| decAgree | 7704 | 1 | — | 0120-giac-3.js |
| curPrecision | 7706 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7710 | 1 | — | 0120-giac-3.js |
| ansBack | 7726 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7744 | 1 | — | 0120-giac-3.js |
| bigGet | 7750 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7753 | 1 | — | 0120-giac-3.js |
| bigTried | 7754 | 1 | — | 0120-giac-3.js |
| hpGet | 7755 | 1 | — | 0120-giac-3.js |
| selUnc | 7759 | 5 | — | 0120-giac-3.js |
| lineUsable | 7765 | 1 | — | 0120-giac-3.js |
| refApprox | 7767 | 6 | — | 0120-giac-3.js |
| refineRefs | 7777 | 36 | — | 0120-giac-3.js |
| askExact | 7819 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7827 | 10 | — | 0120-giac-3.js |
| knowSure | 7839 | 26 | — | 0120-giac-3.js |
| sureRefs | 7866 | 1 | — | 0120-giac-3.js |
| lineAgain | 7872 | 1 | — | 0120-giac-3.js |
| ungrouped | 7873 | 1 | — | 0120-giac-3.js |
| bigExact | 7874 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7915 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7927 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7933 | 4 | — | 0120-giac-3.js |
| insertResult | 7938 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7976 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7985 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7987 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7993 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7994 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8002 | 1 | — | 0120-giac-3.js |
| renderHistory | 8010 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8049 | 4 | — | 0120-giac-3.js |
| drawOlder | 8053 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8068 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8072 | 12 | — | 0120-giac-3.js |
| historyItem | 8085 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8148 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8174 | 16 | — | 0120-giac-3.js |
| oneItems | 8196 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8197 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8198 | 11 | — | 0120-giac-3.js |
| oneLines | 8209 | 14 | — | 0120-giac-3.js |
| edgeFade | 8225 | 6 | — | 0120-giac-3.js |
| fadeSel | 8235 | 1 | — | 0120-giac-3.js |
| fadesIn | 8236 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8249 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8258 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8284 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8335 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8336 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8344 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8378 | 92 | — | 0120-giac-3.js |
| functionOfX | 8473 | 8 | — | 0120-giac-3.js |
| outerParens | 8482 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8501 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8560 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8570 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8580 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8593 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8597 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8609 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8611 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8624 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8627 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8647 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8653 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8654 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8661 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8691 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8692 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8696 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8714 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8832 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8879 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9065 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9127 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9159 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9180 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10294 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10308 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10311 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10317 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10318 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10335 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10339 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10340 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10352 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10362 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10424 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10464 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10593 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10635 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10642 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10643 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10655 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10656 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10657 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10658 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10664 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10690 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10698 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10764 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10806 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10815 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10824 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10833 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10843 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10857 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10873 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10878 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10890 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10891 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10893 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10896 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10902 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10914 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10915 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10917 | 6 | — | 0150-a-line-of-the.js |
| ansGone | 10937 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10948 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10953 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10967 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10982 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10996 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10997 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10999 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11042 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11060 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11068 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11089 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11090 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11102 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11115 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11149 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11163 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11317 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11326 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11344 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11353 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11374 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11380 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11401 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11407 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11417 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11432 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11464 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11469 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11508 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11537 | 17 | — | 0150-a-line-of-the.js |
| panel | 11556 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11601 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11670 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11678 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11699 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11704 | 14 | — | 0160-examples.js |
| runStarter | 11718 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11728 | 1 | — | 0160-examples.js |
| useExample | 11870 | 5 | — | 0160-examples.js |
| openExamples | 11875 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11909 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11944 | 7 | — | 0170-catalogs.js |
| catName | 11988 | 1 | — | 0170-catalogs.js |
| openCatalog | 12107 | 73 | — | 0170-catalogs.js |
| catalogRow | 12180 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12214 | 11 | — | 0170-catalogs.js |
| useItem | 12225 | 5 | — | 0170-catalogs.js |
| unitText | 12267 | 5 | — | 0170-catalogs.js |
| loadSugData | 12272 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12279 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12307 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12323 | 15 | — | 0170-catalogs.js |
| unitsIn | 12340 | 14 | — | 0170-catalogs.js |
| unitNote | 12354 | 1 | — | 0170-catalogs.js |
| conversionChips | 12389 | 13 | — | 0170-catalogs.js |
| nameChips | 12404 | 40 | — | 0170-catalogs.js |
| unitCategory | 12445 | 4 | — | 0170-catalogs.js |
| showSuggest | 12449 | 11 | — | 0170-catalogs.js |
| applySuggest | 12461 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12482 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12524 | 62 | — | 0170-catalogs.js |
| argContext | 12591 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12609 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12645 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12673 | 1 | — | 0180-plot.js |
| topParts | 12675 | 12 | — | 0180-plot.js |
| topEquals | 12688 | 9 | — | 0180-plot.js |
| lineItems | 12700 | 28 | — | 0180-plot.js |
| equal2dKey | 12732 | 1 | — | 0180-plot.js |
| equal2dFor | 12733 | 9 | — | 0180-plot.js |
| plotItems | 12742 | 7 | — | 0180-plot.js |
| itemDefines | 12752 | 1 | — | 0180-plot.js |
| boxKind | 12766 | 1 | — | 0180-plot.js |
| tRange | 12768 | 1 | — | 0180-plot.js |
| sampleCurve | 12770 | 27 | — | 0180-plot.js |
| marchCells | 12799 | 48 | — | 0180-plot.js |
| gridAxis | 12847 | 1 | — | 0180-plot.js |
| computeImplicit | 12849 | 50 | — | 0180-plot.js |
| implicitWindow | 12900 | 8 | — | 0180-plot.js |
| shownExpr | 12911 | 1 | — | 0180-plot.js |
| setItems | 12912 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12952 | 1 | — | 0190-sliders.js |
| sliderLetters | 12954 | 10 | — | 0190-sliders.js |
| withSliders | 12965 | 7 | — | 0190-sliders.js |
| sliderOf | 12975 | 9 | — | 0190-sliders.js |
| sliderSet | 12984 | 5 | — | 0190-sliders.js |
| sliderValues | 12989 | 5 | — | 0190-sliders.js |
| sliderShown | 12994 | 1 | — | 0190-sliders.js |
| sliderBox | 12997 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13125 | 22 | — | 0190-sliders.js |
| sliderGif | 13149 | 39 | — | 0190-sliders.js |
| frameWithBand | 13189 | 12 | — | 0190-sliders.js |
| closedCurve | 13203 | 6 | — | 0190-sliders.js |
| selfCrossings | 13215 | 35 | — | 0190-sliders.js |
| crossesItself | 13250 | 38 | — | 0190-sliders.js |
| overlapShare | 13291 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13327 | 1 | — | 0190-sliders.js |
| curveValue | 13328 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13344 | 23 | — | 0190-sliders.js |
| computeCurves | 13367 | 12 | — | 0190-sliders.js |
| curvesBox | 13380 | 8 | — | 0190-sliders.js |
| drawCurves | 13388 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13408 | 10 | — | 0190-sliders.js |
| openPlot | 13418 | 204 | — | 0190-sliders.js |
| openPlotWith | 13630 | 30 | — | 0190-sliders.js |
| askEngine | 13665 | 4 | — | 0190-sliders.js |
| askNumber | 13674 | 4 | — | 0190-sliders.js |
| askText | 13680 | 1 | — | 0190-sliders.js |
| withoutC | 13684 | 8 | — | 0190-sliders.js |
| applyPending | 13693 | 45 | — | 0190-sliders.js |
| compute | 13738 | 98 | — | 0190-sliders.js |
| autoView | 13836 | 50 | — | 0190-sliders.js |
| ctlRoom | 13887 | 4 | — | 0190-sliders.js |
| withoutRoom | 13892 | 5 | — | 0190-sliders.js |
| gifRoom | 13898 | 5 | — | 0190-sliders.js |
| niceStep | 13903 | 6 | — | 0190-sliders.js |
| engineNum | 13910 | 3 | — | 0190-sliders.js |
| fmt | 13914 | 7 | — | 0190-sliders.js |
| gridValues | 13923 | 8 | — | 0190-sliders.js |
| viewOk | 13932 | 4 | — | 0190-sliders.js |
| draw | 13936 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14047 | 27 | — | 0190-sliders.js |
| shortValue | 14076 | 10 | — | 0190-sliders.js |
| zoom | 14086 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14117 | 134 | — | 0190-sliders.js |
| showPoint | 14251 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14277 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14325 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14326 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14331 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14347 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14351 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14352 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14367 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14396 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14406 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14427 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14479 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14484 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14490 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14501 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14512 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14522 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14548 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14564 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14585 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14592 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14599 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14618 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14636 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14638 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14651 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14678 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14680 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14685 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14698 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14706 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14708 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14728 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14751 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14757 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14764 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14783 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14814 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14826 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14839 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14841 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14846 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14852 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14853 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14855 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14856 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14863 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14874 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14902 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14970 | 62 | — | 0230-area.js |
| syncAreaBox | 15033 | 8 | — | 0230-area.js |
| setAreaOpen | 15043 | 11 | — | 0230-area.js |
| revToggled | 15056 | 11 | — | 0230-area.js |
| revFailed | 15075 | 6 | — | 0230-area.js |
| revLit | 15081 | 1 | — | 0230-area.js |
| revTo3d | 15082 | 25 | — | 0230-area.js |
| revHint | 15109 | 13 | — | 0230-area.js |
| revReady | 15124 | 7 | — | 0230-area.js |
| buildShapes | 15135 | 27 | — | 0230-area.js |
| buildShapes2d | 15162 | 1 | — | 0230-area.js |
| drawShape2d | 15165 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15177 | 23 | — | 0230-area.js |
| areaG | 15200 | 1 | — | 0230-area.js |
| areaTyped | 15204 | 1 | — | 0230-area.js |
| areaPairChanged | 15205 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15277 | 16 | — | 0230-area.js |
| findCrossings | 15297 | 35 | — | 0230-area.js |
| crossingsOver | 15335 | 12 | — | 0230-area.js |
| niceNumber | 15349 | 14 | — | 0230-area.js |
| short | 15363 | 1 | — | 0230-area.js |
| numberPart | 15365 | 4 | — | 0230-area.js |
| splitRoots | 15370 | 8 | — | 0230-area.js |
| computeArea | 15381 | 11 | — | 0230-area.js |
| areaKey | 15393 | 4 | — | 0230-area.js |
| showAreaMode | 15397 | 7 | — | 0230-area.js |
| setAreaMode | 15404 | 11 | — | 0230-area.js |
| revealArea | 15416 | 9 | — | 0230-area.js |
| computeAreaOnly | 15426 | 75 | — | 0230-area.js |
| seriesY | 15503 | 11 | — | 0230-area.js |
| drawArea | 15514 | 88 | — | 0230-area.js |
| fmtK | 15603 | 5 | — | 0230-area.js |
| revState | 15609 | 4 | — | 0230-area.js |
| revUndoable | 15613 | 12 | — | 0230-area.js |
| revRestore | 15625 | 7 | — | 0230-area.js |
| revOpen | 15633 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15652 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15653 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15655 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15660 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15672 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15675 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15690 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15724 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15731 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15739 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15760 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15770 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15774 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15829 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15831 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15969 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15996 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16078 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16222 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16254 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16267 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16283 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16284 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16286 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16298 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16311 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16318 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16322 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16333 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16539 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16556 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16721 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16739 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16742 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16766 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16786 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16793 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16818 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16831 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16897 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17010 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17045 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17058 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17088 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17110 | 1 | — | 0260-volume.js |
| shapeTo3d | 17112 | 7 | — | 0260-volume.js |
| buildVolume3d | 17119 | 143 | — | 0260-volume.js |
| volumeAuto | 17264 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17276 | 6 | — | 0260-volume.js |
| drawSphere | 17284 | 26 | — | 0260-volume.js |
| clearVolume | 17311 | 8 | — | 0260-volume.js |
| setVolumeShade | 17321 | 15 | — | 0260-volume.js |
| solidNow | 17344 | 7 | — | 0260-volume.js |
| showSolidValues | 17351 | 17 | — | 0260-volume.js |
| solidRefresh | 17369 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17374 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17381 | 30 | — | 0260-volume.js |
| volumeSetup | 17412 | 10 | — | 0260-volume.js |
| realRegion | 17432 | 10 | — | 0260-volume.js |
| findRealRegion | 17442 | 58 | — | 0260-volume.js |
| signChanges | 17501 | 9 | — | 0260-volume.js |
| polar | 17510 | 1 | — | 0260-volume.js |
| regionExpr | 17513 | 6 | — | 0260-volume.js |
| regionNumeric | 17521 | 10 | — | 0260-volume.js |
| regionDigits | 17532 | 1 | — | 0260-volume.js |
| regionExact | 17538 | 1 | — | 0260-volume.js |
| regionIntegral | 17541 | 9 | — | 0260-volume.js |
| aboutValue | 17551 | 1 | — | 0260-volume.js |
| computeVolume | 17554 | 32 | — | 0260-volume.js |
| encOffer | 17589 | 9 | — | 0260-volume.js |
| computeSurface | 17600 | 64 | — | 0260-volume.js |
| encD | 17687 | 1 | — | 0260-volume.js |
| encGrid | 17689 | 5 | — | 0260-volume.js |
| encParts | 17695 | 22 | — | 0260-volume.js |
| encEdge | 17719 | 14 | — | 0260-volume.js |
| nearSimples | 17734 | 12 | — | 0260-volume.js |
| nearSimple | 17746 | 1 | — | 0260-volume.js |
| shiftSq | 17748 | 1 | — | 0260-volume.js |
| encValues | 17750 | 1 | — | 0260-volume.js |
| encRound | 17752 | 39 | — | 0260-volume.js |
| encRect | 17793 | 33 | — | 0260-volume.js |
| encSum | 17828 | 28 | — | 0260-volume.js |
| encNumeric | 17858 | 6 | — | 0260-volume.js |
| encText | 17865 | 12 | — | 0260-volume.js |
| encExpr | 17879 | 13 | — | 0260-volume.js |
| encIntegral | 17894 | 20 | — | 0260-volume.js |
| encRegion | 17917 | 34 | — | 0260-volume.js |
| computeEnclosed | 17952 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18042 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18043 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18056 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18068 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18089 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18091 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18191 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18264 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18281 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18281 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18283 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18290 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18305 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18313 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18319 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18353 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18363 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18375 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18459 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18465 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18474 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18546 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18548 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18557 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18582 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18613 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18679 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18699 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18712 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18723 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18724 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18730 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18780 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18781 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18787 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18811 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18820 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18851 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18858 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18861 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18868 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18886 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18890 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18914 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18921 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18926 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18927 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19111 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19124 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19174 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19182 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19198 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19232 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19250 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19251 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19258 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19264 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19276 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19281 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19296 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19315 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19336 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19386 | 10 | — | 0290-3d-plot-1.js |
| labText | 19397 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19400 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19401 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19412 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19427 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19432 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19451 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19466 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19495 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19497 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19499 | 1 | — | 0290-3d-plot-1.js |
| digits | 19501 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19511 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19515 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19522 | 29 | — | 0290-3d-plot-1.js |
| digText | 19552 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19561 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19563 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19565 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19569 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19581 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19661 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19670 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19686 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19693 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19866 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19893 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19922 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19943 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19955 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19968 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19981 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20039 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20042 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20071 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20149 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20180 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20221 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20266 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20273 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20279 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20288 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20293 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20299 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20300 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20301 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20305 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20306 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20307 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20315 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20367 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20391 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20448 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20478 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20509 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20533 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20540 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20595 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20602 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20813 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20832 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20875 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20878 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20879 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20881 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20885 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20891 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21006 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21055 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21075 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21210 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21223 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21280 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21401 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21566 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21609 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21809 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21830 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21832 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21843 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21862 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21893 | 1 | — | 0310-3d-plot-3.js |
| pp | 21895 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21898 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21905 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21915 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21922 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21960 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22000 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22008 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22015 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22045 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22047 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22054 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22071 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22085 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22160 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22275 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22345 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22374 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22427 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22452 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22511 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22523 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22775 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22779 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23562 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23575 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23596 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23627 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23847 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23848 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23850 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23859 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23860 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23862 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23865 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23866 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23872 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23883 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23884 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23897 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23930 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23944 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23964 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23987 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24011 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24032 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24047 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24067 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24093 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24103 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24127 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24140 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24166 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24703 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24709 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24711 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24730 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24788 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24792 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24798 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24806 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24818 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25022 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25025 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25028 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25029 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25030 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25056 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25063 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25075 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25084 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25104 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25127 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25133 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25137 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25156 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25194 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25238 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25272 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25274 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25275 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25281 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25283 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25295 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25308 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25320 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25331 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25350 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25363 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25385 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25392 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25404 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25409 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25454 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25482 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25497 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25534 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25602 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25822 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25847 | 14 | — | 0380-user-definitions.js |
| noteNames | 25862 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25878 | 27 | — | 0380-user-definitions.js |
| renameDef | 25909 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25918 | 1 | — | 0380-user-definitions.js |
| openDefs | 25919 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26067 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26075 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26094 | 9 | — | 0390-exchange-rates.js |
| openRates | 26103 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26137 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26147 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26148 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26157 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26168 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26178 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26222 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26243 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26255 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26268 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26281 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26282 | 28 | — | 0400-history-search-selection.js |
| selKey | 26315 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26316 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26340 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26365 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26373 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26402 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26410 | 12 | — | 0400-history-search-selection.js |
| selMore | 26422 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26495 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26500 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26512 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26513 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26529 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26538 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26563 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26588 | 12 | — | 0410-memory-keys.js |
| showMemory | 26600 | 6 | — | 0410-memory-keys.js |
| memOp | 26612 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26629 | 3 | — | 0410-memory-keys.js |
| memAdd | 26632 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26683 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26700 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26710 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26716 | 5 | — | 0420-what-is-new.js |
| closeNews | 26723 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26724 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26769 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26792 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26793 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26796 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26807 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26809 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26838 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26848 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26853 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26862 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26912 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26914 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26930 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26939 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26948 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26966 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26988 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27006 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27015 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27032 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27035 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27041 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27050 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27060 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27071 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27095 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27116 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27117 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27131 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27137 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27143 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27158 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27262 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27269 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27297 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27303 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27312 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27319 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27328 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27333 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27338 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27339 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27340 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27349 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27354 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27365 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27372 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27396 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27399 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27416 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27447 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27454 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27457 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27460 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27464 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27475 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27494 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27713 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27731 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27733 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27741 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27744 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27753 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27760 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27767 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27795 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27796 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27800 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27812 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27826 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27888 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27921 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28012 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28025 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28058 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28121 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28123 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28159 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28174 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28190 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28192 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28205 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28219 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28280 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28290 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28300 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28403 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28478 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28528 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28601 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28641 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28646 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28652 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28710 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28717 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28719 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28739 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28740 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28741 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28743 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28746 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28747 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28793 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28808 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28812 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28818 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28824 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28870 | 1 | — | 0450-conversion.js |
| fuelFrom | 28871 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28874 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28893 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28895 | 5 | — | 0460-statistics-1.js |
| statNum | 28901 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28916 | 5 | — | 0460-statistics-1.js |
| statVal | 28925 | 4 | — | 0460-statistics-1.js |
| statPlain | 28937 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28948 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28960 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28972 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28985 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28992 | 4 | — | 0460-statistics-1.js |
| statMedian | 29002 | 1 | — | 0460-statistics-1.js |
| statSum | 29006 | 5 | — | 0460-statistics-1.js |
| statOne | 29012 | 17 | — | 0460-statistics-1.js |
| allSame | 29032 | 1 | — | 0460-statistics-1.js |
| statLine | 29035 | 17 | — | 0460-statistics-1.js |
| statR2 | 29054 | 10 | — | 0460-statistics-1.js |
| statModels | 29065 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29184 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29194 | 14 | — | 0460-statistics-1.js |
| slipKey | 29236 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29238 | 155 | — | 0460-statistics-1.js |
| importDecode | 29408 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29425 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29446 | 7 | — | 0460-statistics-1.js |
| importParse | 29454 | 33 | — | 0460-statistics-1.js |
| importFailText | 29487 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29498 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29513 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29588 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29612 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29618 | 2 | — | 0460-statistics-1.js |
| noteWord | 29622 | 1 | — | 0460-statistics-1.js |
| noteUses | 29624 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29638 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30314 | 9 | — | 0460-statistics-1.js |
| DISTS | 30324 | 7 | — | 0460-statistics-1.js |
| distCheck | 30333 | 7 | — | 0460-statistics-1.js |
| distPdf | 30341 | 14 | — | 0460-statistics-1.js |
| distMoments | 30376 | 7 | — | 0470-statistics-2.js |
| distRange | 30383 | 8 | — | 0470-statistics-2.js |
| distExpr | 30397 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30414 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30457 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30485 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30501 | 8 | — | 0470-statistics-2.js |
| tickNum | 30509 | 1 | — | 0470-statistics-2.js |
| binStep | 30513 | 10 | — | 0470-statistics-2.js |
| statPoly | 30524 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30545 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30547 | 1 | — | 0470-statistics-2.js |
| statsNow | 30553 | 1 | — | 0470-statistics-2.js |
| statsWith | 30560 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30572 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30595 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30609 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31347 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31734 | 1 | — | 0480-tools-1.js |
| toolMatches | 31735 | 6 | — | 0480-tools-1.js |
| toolTexts | 31746 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31759 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31768 | 4 | — | 0480-tools-1.js |
| toolMoment | 31777 | 1 | — | 0480-tools-1.js |
| toolCopy | 31778 | 1 | — | 0480-tools-1.js |
| toolKeep | 31779 | 1 | — | 0480-tools-1.js |
| toolMemo | 31781 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31782 | 1 | — | 0480-tools-1.js |
| itApi | 31783 | 8 | — | 0480-tools-1.js |
| loadCAD | 31792 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31798 | 4 | — | 0480-tools-1.js |
| cadApi | 31802 | 12 | — | 0480-tools-1.js |
| openCAD | 31814 | 4 | — | 0480-tools-1.js |
| pickCad | 31820 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31845 | 8 | — | 0480-tools-1.js |
| cadArrived | 31853 | 26 | — | 0480-tools-1.js |
| loadAR | 31880 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31883 | 4 | — | 0480-tools-1.js |
| arApi | 31889 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31896 | 3 | — | 0480-tools-1.js |
| loadTech | 31902 | 4 | — | 0480-tools-1.js |
| jsonOf | 31906 | 1 | — | 0480-tools-1.js |
| techApi | 31907 | 23 | — | 0480-tools-1.js |
| openTech | 31930 | 3 | — | 0480-tools-1.js |
| addToolLine | 31935 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31949 | 1 | — | 0480-tools-1.js |
| itKindOf | 31954 | 15 | — | 0480-tools-1.js |
| itWork | 31969 | 4 | — | 0480-tools-1.js |
| itPreview | 31974 | 8 | — | 0480-tools-1.js |
| itCommit | 31983 | 8 | — | 0480-tools-1.js |
| updateItBand | 31994 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32010 | 3 | — | 0480-tools-1.js |
| useTool | 32013 | 11 | — | 0480-tools-1.js |
| toolRow | 32024 | 5 | — | 0480-tools-1.js |
| openTools | 32029 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32095 | 2 | — | 0480-tools-1.js |
| PV | 32098 | 23 | — | 0480-tools-1.js |
| PHYS | 32123 | 144 | — | 0480-tools-1.js |
| sigDigits | 32268 | 8 | — | 0480-tools-1.js |
| sigRound | 32278 | 13 | — | 0480-tools-1.js |
| unitShow | 32292 | 1 | — | 0480-tools-1.js |
| supNum | 32293 | 1 | — | 0480-tools-1.js |
| unitDim | 32296 | 8 | — | 0480-tools-1.js |
| physValue | 32306 | 14 | — | 0480-tools-1.js |
| physParse | 32321 | 6 | — | 0480-tools-1.js |
| physSolve | 32328 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32369 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32570 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32571 | 1 | — | 0480-tools-1.js |
| prRng | 32574 | 5 | — | 0480-tools-1.js |
| prGcd | 32579 | 1 | — | 0480-tools-1.js |
| prQ | 32580 | 1 | — | 0480-tools-1.js |
| prQtext | 32581 | 1 | — | 0480-tools-1.js |
| prPoly | 32584 | 9 | — | 0480-tools-1.js |
| prMake | 32594 | 75 | — | 0480-tools-1.js |
| prSteps | 32670 | 1 | — | 0480-tools-1.js |
| prAsk | 32671 | 6 | — | 0480-tools-1.js |
| prAnswer | 32678 | 8 | — | 0480-tools-1.js |
| prParts | 32687 | 7 | — | 0480-tools-1.js |
| prJudge | 32695 | 23 | — | 0480-tools-1.js |
| prHint | 32719 | 11 | — | 0480-tools-1.js |
| prRedo | 32730 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32731 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32732 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32736 | 2 | — | 0480-tools-1.js |
| prIsIT | 32738 | 1 | — | 0480-tools-1.js |
| prSub | 32739 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32740 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32741 | 76 | — | 0480-tools-1.js |
| prAskIT | 32817 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32843 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32855 | 18 | — | 0480-tools-1.js |
| prHintIT | 32874 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32902 | 32 | — | 0480-tools-1.js |
| itGoName | 33050 | 6 | — | 0490-tools-2.js |
| itGo | 33056 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33061 | 23 | — | 0490-tools-2.js |
| openITIndex | 33084 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33098 | 13 | — | 0490-tools-2.js |
| prPrint | 33111 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33121 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33231 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33315 | 1 | — | 0490-tools-2.js |
| cardOf | 33324 | 1 | — | 0490-tools-2.js |
| levelName | 33325 | 1 | — | 0490-tools-2.js |
| openLearn | 33326 | 30 | — | 0490-tools-2.js |
| cardGraph | 33357 | 34 | — | 0490-tools-2.js |
| cardExample | 33395 | 18 | — | 0490-tools-2.js |
| cardSection | 33413 | 1 | — | 0490-tools-2.js |
| symLearned | 33430 | 1 | — | 0490-tools-2.js |
| symDictInto | 33431 | 26 | — | 0490-tools-2.js |
| symExample | 33461 | 7 | — | 0490-tools-2.js |
| symSlider | 33469 | 25 | — | 0490-tools-2.js |
| openSymCard | 33495 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33522 | 33 | — | 0490-tools-2.js |
| openCard | 33556 | 34 | — | 0490-tools-2.js |
| autoArgs | 33591 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33601 | 27 | — | 0490-tools-2.js |
| keyWhere | 33632 | 8 | — | 0490-tools-2.js |
| howShown | 33640 | 1 | — | 0490-tools-2.js |
| howGo | 33641 | 1 | — | 0490-tools-2.js |
| howRow | 33642 | 9 | — | 0490-tools-2.js |
| cardForLine | 33652 | 24 | — | 0490-tools-2.js |
| cardKeys | 33677 | 1 | — | 0490-tools-2.js |
| cardHow | 33682 | 7 | — | 0490-tools-2.js |
| lsE | 33690 | 1 | — | 0490-tools-2.js |
| lsS | 33691 | 1 | — | 0490-tools-2.js |
| ownText | 33693 | 1 | — | 0490-tools-2.js |
| lessonFill | 33704 | 10 | — | 0490-tools-2.js |
| prHow | 33716 | 1 | — | 0490-tools-2.js |
| unitSheet | 33719 | 10 | — | 0490-tools-2.js |
| newestLine | 33732 | 1 | — | 0490-tools-2.js |
| openToolId | 33733 | 1 | — | 0490-tools-2.js |
| open3dTry | 33734 | 7 | — | 0490-tools-2.js |
| needLine | 33741 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33742 | 36 | — | 0490-tools-2.js |
| openAppCard | 33778 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33797 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33802 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33810 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33822 | 8 | — | 0500-lists.js |
| openLists | 33830 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33840 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33907 | 2 | — | 0510-result-actions.js |
| copyActs | 33909 | 1 | — | 0510-result-actions.js |
| valueSheet | 33910 | 6 | — | 0510-result-actions.js |
| resultSheet | 33924 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33937 | 7 | — | 0510-result-actions.js |
| keepResult | 33951 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34124 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34329 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34366 | 11 | — | 0520-settings.js |
| fitBar | 34383 | 8 | — | 0520-settings.js |
| fitEntry | 34401 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34417 | 10 | — | 0520-settings.js |
| precisionSheet | 34428 | 14 | — | 0520-settings.js |
| cycle | 34442 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34468 | 5 | — | 0530-about.js |
| shareApp | 34474 | 6 | — | 0530-about.js |
| sendFeedback | 34482 | 9 | — | 0530-about.js |
| openAbout | 34491 | 51 | — | 0530-about.js |
| loadLicenses | 34543 | 10 | — | 0530-about.js |
| openLicenses | 34553 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34583 | 1 | — | 0540-pro.js |
| proPrompt | 34589 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34626 | 5 | — | 0540-pro.js |
| openTerms | 34634 | 1 | — | 0540-pro.js |
| cautionLine | 34640 | 4 | — | 0540-pro.js |
| joinSentences | 34645 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34650 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34662 | 1 | — | 0540-pro.js |
| PRO_LINE | 34664 | 24 | — | 0540-pro.js |
| PRO_INFO | 34689 | 32 | — | 0540-pro.js |
| proFeatures | 34725 | 7 | — | 0540-pro.js |
| proIco | 34755 | 6 | — | 0540-pro.js |
| freeFeatures | 34762 | 6 | — | 0540-pro.js |
| openPro | 34768 | 7 | — | 0540-pro.js |
| proStrip | 34779 | 18 | — | 0540-pro.js |
| fillPro | 34797 | 78 | — | 0540-pro.js |
| buyPro | 34875 | 4 | — | 0540-pro.js |
| restorePro | 34879 | 5 | — | 0540-pro.js |
| proChanged | 34885 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34901 | 30 | — | 0550-export.js |
| plainNumber | 34936 | 4 | — | 0550-export.js |
| clearHistImport | 34948 | 4 | histImport | 0550-export.js |
| importHistory | 34952 | 6 | histImport | 0550-export.js |
| csvContext | 34973 | 6 | — | 0550-export.js |
| readContext | 34979 | 13 | — | 0550-export.js |
| mapSnapshot | 34992 | 1 | — | 0550-export.js |
| fitFormOk | 34997 | 1 | — | 0550-export.js |
| histArith | 35003 | 28 | — | 0550-export.js |
| histValueOk | 35031 | 1 | — | 0550-export.js |
| histDec | 35039 | 1 | — | 0550-export.js |
| histKindCell | 35047 | 1 | — | 0550-export.js |
| histValueCell | 35054 | 1 | — | 0550-export.js |
| histSolFits | 35057 | 9 | — | 0550-export.js |
| histValueFits | 35069 | 21 | — | 0550-export.js |
| histToolFromFile | 35094 | 15 | — | 0550-export.js |
| histKeyExpr | 35110 | 1 | — | 0550-export.js |
| histFromComma | 35112 | 7 | — | 0550-export.js |
| histFromFile | 35123 | 6 | — | 0550-export.js |
| histExprFromFile | 35132 | 4 | — | 0550-export.js |
| histMinute | 35138 | 1 | — | 0550-export.js |
| histFileSame | 35151 | 23 | — | 0550-export.js |
| histAnswerKey | 35177 | 6 | — | 0550-export.js |
| histSameLine | 35186 | 2 | — | 0550-export.js |
| renumberRead | 35192 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35207 | 6 | — | 0550-export.js |
| parseHistoryFile | 35214 | 91 | — | 0550-export.js |
| histCsvKey | 35330 | 1 | — | 0550-export.js |
| readHistoryFile | 35339 | 85 | histPinned | 0550-export.js |
| historyFileText | 35428 | 1 | — | 0550-export.js |
| exportHistory | 35431 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35462 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35467 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35475 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35485 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35491 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35500 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35518 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35548 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35571 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35578 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35613 | 7 | — | 0570-back-pause.js |
| resetKeys | 35624 | 5 | — | 0570-back-pause.js |
| resetSheet | 35629 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35654 | 12 | — | 0570-back-pause.js |
| undoReady | 35668 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35672 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35674 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35677 | 7 | — | 0570-back-pause.js |
| resetAll | 35684 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35714 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35723 | 23 | — | 0570-back-pause.js |
| defsOf | 35746 | 1 | — | 0570-back-pause.js |
| namesGone | 35748 | 10 | — | 0570-back-pause.js |
| putBackLater | 35761 | 7 | — | 0570-back-pause.js |
| lostSheet | 35770 | 10 | — | 0570-back-pause.js |
| resetUndo | 35780 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35841 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35850 | 4 | — | 0570-back-pause.js |
| plainObj | 35854 | 1 | — | 0570-back-pause.js |
| keptInner | 35856 | 1 | — | 0570-back-pause.js |
| nameOk | 35858 | 1 | — | 0570-back-pause.js |
| textOk | 35859 | 1 | — | 0570-back-pause.js |
| defVarOk | 35860 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35861 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35864 | 2 | — | 0570-back-pause.js |
| backupValue | 35867 | 57 | — | 0570-back-pause.js |
| backupCheck | 35927 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35976 | 4 | — | 0570-back-pause.js |
| utf8Size | 36001 | 10 | — | 0570-back-pause.js |
| megabytes | 36011 | 1 | — | 0570-back-pause.js |
| groupedInt | 36012 | 1 | — | 0570-back-pause.js |
| backupOver | 36014 | 35 | — | 0570-back-pause.js |
| backupData | 36050 | 24 | — | 0570-back-pause.js |
| backupExport | 36074 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36111 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36125 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36143 | 13 | — | 0570-back-pause.js |
| backupArrived | 36157 | 7 | — | 0570-back-pause.js |
| backupSheet | 36165 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36195 | 1 | — | 0570-back-pause.js |
| defineEach | 36197 | 12 | — | 0570-back-pause.js |
| backupApply | 36209 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36260 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36261 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36294 | 3 | — | 0580-boot.js |
| activeSkin | 36297 | 1 | — | 0580-boot.js |
| skinFace | 36299 | 6 | — | 0580-boot.js |
| openSettingAt | 36306 | 8 | — | 0580-boot.js |
| openThemes | 36315 | 5 | — | 0580-boot.js |
| closeSkinTip | 36325 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36326 | 21 | skinTip | 0580-boot.js |
| tellBars | 36350 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36360 | 7 | — | 0580-boot.js |
| addKeyHint | 36368 | 4 | — | 0580-boot.js |
| syncKeyHints | 36372 | 6 | — | 0580-boot.js |
| fitKeyHints | 36380 | 13 | — | 0580-boot.js |
| applyTheme | 36394 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36425 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36449 | 20 | — | 0580-boot.js |
| chooseLanguage | 36472 | 5 | — | 0580-boot.js |
| langAutoLabel | 36478 | 5 | — | 0580-boot.js |
| langAutoNote | 36483 | 1 | — | 0580-boot.js |
| setLanguage | 36484 | 25 | — | 0580-boot.js |
| boot | 36533 | 28 | — | 0580-boot.js |
| startupMark | 36566 | 8 | — | 0580-boot.js |
| startEngine | 36574 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
