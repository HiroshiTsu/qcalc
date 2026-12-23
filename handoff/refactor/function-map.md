# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,647、ページの関数の一番上の関数 1,608、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22795 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30625 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29654 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24182 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5174 | 255 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22539 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25618 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27510 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34140 | 205 | settings | 0520-settings.js |
| openPlot | 13434 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16349 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24834 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21625 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32385 | 193 | tools | 0480-tools-1.js |
| openWhole | 8890 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18943 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31363 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20618 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19709 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16572 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21417 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29254 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11179 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25935 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32139 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17135 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16094 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15847 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14133 | 134 | sliders (1.15.0) | 0190-sliders.js |
| casTry | 4669 | 133 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11341 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1697 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2689 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27744 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10620 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1704 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2194 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2430 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26109 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8020 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2654 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26237 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29527 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1701 | 46 | 2 | keepLine, releaseKept |
| histSel | 1679 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1706 | 7 | 2 | liveCell, liveCellOff |
| page | 1988 | 7 | 2 | setPage, settingsChanged |
| sugData | 12257 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36275 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1679 | 4 | 2 | closeNews, showNews |
| memory | 1681 | 4 | 2 | memAdd, memOp |
| fromBand | 1707 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5151 | 3 | 2 | commit, commitWork |
| stopping | 5151 | 3 | 2 | commit, commitWork |
| skinTip | 36340 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1679 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1706 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1777 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1705 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5151 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11714 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12257 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34961 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26954 | 4 | 1 | digitsMark |
| histReveal | 1710 | 3 | 1 | revealHistLine |
| pinch | 1837 | 3 | 1 | bindPinch |
| engineName | 34474 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 551 | 2 | 1 | setAnsFromPage |
| liveRes | 1705 | 2 | 1 | showPreview |
| progEl | 2366 | 2 | 1 | progBand |
| previewTimer | 3249 | 2 | 1 | exprChanged |
| busyTimer | 5151 | 2 | 1 | commitWork |
| flashTimer | 5450 | 2 | 1 | flashRecorded |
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
| casTry | 4669 | 133 | casUsed | 0100-giac-1.js |
| withGiac | 4807 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4828 | 64 | — | 0100-giac-1.js |
| whyNone | 4893 | 6 | — | 0100-giac-1.js |
| topArgs | 4900 | 10 | — | 0100-giac-1.js |
| orderNote | 4914 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4917 | 1 | — | 0100-giac-1.js |
| engineForm | 4918 | 1 | — | 0100-giac-1.js |
| exactAgain | 4929 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4940 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4978 | 15 | — | 0100-giac-1.js |
| quantityName | 4993 | 1 | — | 0100-giac-1.js |
| dimText | 4995 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5007 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5012 | 25 | — | 0100-giac-1.js |
| showPreview | 5045 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5057 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5058 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5059 | 36 | — | 0100-giac-1.js |
| inchHint | 5098 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5109 | 1 | — | 0100-giac-1.js |
| symbolNote | 5112 | 20 | — | 0100-giac-1.js |
| inchNote | 5132 | 11 | — | 0100-giac-1.js |
| cutMessage | 5144 | 6 | — | 0100-giac-1.js |
| commit | 5162 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5174 | 255 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5444 | 1 | — | 0100-giac-1.js |
| keptStale | 5445 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5447 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5451 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5458 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5502 | 19 | — | 0100-giac-1.js |
| releaseKept | 5523 | 31 | kept | 0100-giac-1.js |
| keptCut | 5560 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5608 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5632 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5642 | 16 | — | 0100-giac-1.js |
| definitionMade | 5658 | 30 | — | 0100-giac-1.js |
| setInput | 5688 | 11 | — | 0100-giac-1.js |
| hasAns | 5705 | 1 | — | 0110-giac-2.js |
| ansResolved | 5706 | 14 | — | 0110-giac-2.js |
| ansAgain | 5725 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5749 | 7 | — | 0110-giac-2.js |
| announce | 5781 | 7 | — | 0110-giac-2.js |
| formBoxes | 5814 | 1 | — | 0110-giac-2.js |
| cfRow | 5816 | 1 | — | 0110-giac-2.js |
| cfCol | 5817 | 1 | — | 0110-giac-2.js |
| cfOp | 5818 | 1 | — | 0110-giac-2.js |
| cfBig | 5819 | 1 | — | 0110-giac-2.js |
| cfT | 5820 | 1 | — | 0110-giac-2.js |
| cfLbl | 5821 | 1 | — | 0110-giac-2.js |
| textWidth | 5921 | 1 | — | 0110-giac-2.js |
| cfTeX | 5923 | 1 | — | 0110-giac-2.js |
| renderTeX | 5924 | 4 | — | 0110-giac-2.js |
| scanBox | 5932 | 11 | — | 0110-giac-2.js |
| boxText | 5944 | 5 | — | 0110-giac-2.js |
| isName | 5949 | 1 | — | 0110-giac-2.js |
| asUnknown | 5952 | 5 | — | 0110-giac-2.js |
| formUnknown | 5960 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5962 | 9 | — | 0110-giac-2.js |
| formVar | 5972 | 5 | — | 0110-giac-2.js |
| formValue | 5977 | 10 | — | 0110-giac-2.js |
| eqNames | 5988 | 4 | — | 0110-giac-2.js |
| countEq | 5992 | 1 | — | 0110-giac-2.js |
| formProblems | 5994 | 36 | — | 0110-giac-2.js |
| formMissing | 6031 | 9 | — | 0110-giac-2.js |
| openForm | 6041 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6164 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6226 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6250 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6300 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6304 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6339 | 7 | — | 0110-giac-2.js |
| showCellPos | 6346 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6351 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6379 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6389 | 1 | — | 0110-giac-2.js |
| buildEquations | 6390 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6424 | 2 | — | 0110-giac-2.js |
| removeEquation | 6426 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6437 | 6 | — | 0110-giac-2.js |
| eqSide | 6444 | 5 | — | 0110-giac-2.js |
| solveExpr | 6449 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6463 | 4 | — | 0110-giac-2.js |
| closeForm | 6467 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6479 | 4 | — | 0110-giac-2.js |
| focusBox | 6486 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6495 | 11 | — | 0110-giac-2.js |
| formEnter | 6509 | 17 | — | 0110-giac-2.js |
| formChanged | 6526 | 68 | — | 0110-giac-2.js |
| revealResult | 6598 | 14 | — | 0110-giac-2.js |
| formInsert | 6613 | 17 | — | 0110-giac-2.js |
| formCalculate | 6630 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6663 | 8 | — | 0110-giac-2.js |
| formRestore | 6671 | 8 | — | 0110-giac-2.js |
| formRemember | 6680 | 19 | — | 0110-giac-2.js |
| keepDraft | 6702 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6707 | 5 | — | 0110-giac-2.js |
| formStep | 6713 | 14 | — | 0110-giac-2.js |
| formClear | 6727 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6738 | 23 | — | 0110-giac-2.js |
| matrixCells | 6762 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6772 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6785 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6802 | 11 | — | 0110-giac-2.js |
| pasteValue | 6815 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6823 | 10 | — | 0110-giac-2.js |
| pastedValues | 6834 | 12 | — | 0110-giac-2.js |
| pasteText | 6848 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6854 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6921 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6930 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6959 | 27 | — | 0110-giac-2.js |
| parseBlock | 6986 | 17 | — | 0110-giac-2.js |
| formPaste | 7003 | 42 | — | 0110-giac-2.js |
| splitTop | 7047 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7058 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7101 | 9 | — | 0110-giac-2.js |
| hasX | 7116 | 1 | — | 0110-giac-2.js |
| r6 | 7117 | 1 | — | 0110-giac-2.js |
| eqVars | 7118 | 4 | — | 0110-giac-2.js |
| formGraphable | 7122 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7142 | 12 | — | 0110-giac-2.js |
| around | 7154 | 1 | — | 0110-giac-2.js |
| pairText | 7155 | 1 | — | 0110-giac-2.js |
| formGraph | 7156 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7240 | 11 | — | 0120-giac-3.js |
| plotSystem | 7252 | 15 | — | 0120-giac-3.js |
| matrixRows | 7278 | 15 | — | 0120-giac-3.js |
| graphRoute | 7293 | 32 | — | 0120-giac-3.js |
| graphOf | 7325 | 23 | — | 0120-giac-3.js |
| graphLabel | 7349 | 2 | — | 0120-giac-3.js |
| plottable | 7356 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7365 | 1 | — | 0120-giac-3.js |
| beforeClose | 7367 | 4 | — | 0120-giac-3.js |
| selectBox | 7373 | 17 | — | 0120-giac-3.js |
| firstPart | 7392 | 1 | — | 0120-giac-3.js |
| referenceParts | 7406 | 1 | — | 0120-giac-3.js |
| referenceText | 7407 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7408 | 1 | — | 0120-giac-3.js |
| lineRefs | 7410 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7411 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7438 | 20 | — | 0120-giac-3.js |
| putAns | 7461 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7472 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7474 | 1 | — | 0120-giac-3.js |
| rowValue | 7505 | 8 | — | 0120-giac-3.js |
| insertText | 7516 | 1 | — | 0120-giac-3.js |
| wrapValue | 7517 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7520 | 7 | — | 0120-giac-3.js |
| roundHowText | 7528 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7534 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7540 | 1 | — | 0120-giac-3.js |
| sureZeros | 7545 | 5 | — | 0120-giac-3.js |
| farFrom | 7551 | 8 | — | 0120-giac-3.js |
| halfUlp | 7560 | 1 | — | 0120-giac-3.js |
| keptValue | 7568 | 7 | — | 0120-giac-3.js |
| applyUnc | 7577 | 1 | — | 0120-giac-3.js |
| settlePM | 7582 | 1 | — | 0120-giac-3.js |
| settleUnc | 7587 | 22 | — | 0120-giac-3.js |
| pmRight | 7626 | 1 | — | 0120-giac-3.js |
| lossKind | 7627 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7642 | 1 | — | 0120-giac-3.js |
| lossFound | 7645 | 18 | — | 0120-giac-3.js |
| settleLoss | 7665 | 34 | — | 0120-giac-3.js |
| lossPreview | 7701 | 6 | — | 0120-giac-3.js |
| decParts | 7709 | 1 | — | 0120-giac-3.js |
| sigDigits | 7711 | 1 | — | 0120-giac-3.js |
| roundSig | 7713 | 1 | — | 0120-giac-3.js |
| decAgree | 7715 | 1 | — | 0120-giac-3.js |
| curPrecision | 7717 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7721 | 1 | — | 0120-giac-3.js |
| ansBack | 7737 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7755 | 1 | — | 0120-giac-3.js |
| bigGet | 7761 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7764 | 1 | — | 0120-giac-3.js |
| bigTried | 7765 | 1 | — | 0120-giac-3.js |
| hpGet | 7766 | 1 | — | 0120-giac-3.js |
| selUnc | 7770 | 5 | — | 0120-giac-3.js |
| lineUsable | 7776 | 1 | — | 0120-giac-3.js |
| refApprox | 7778 | 6 | — | 0120-giac-3.js |
| refineRefs | 7788 | 36 | — | 0120-giac-3.js |
| askExact | 7830 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7838 | 10 | — | 0120-giac-3.js |
| knowSure | 7850 | 26 | — | 0120-giac-3.js |
| sureRefs | 7877 | 1 | — | 0120-giac-3.js |
| lineAgain | 7883 | 1 | — | 0120-giac-3.js |
| ungrouped | 7884 | 1 | — | 0120-giac-3.js |
| bigExact | 7885 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7926 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7938 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7944 | 4 | — | 0120-giac-3.js |
| insertResult | 7949 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7987 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7996 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7998 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8004 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8005 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8013 | 1 | — | 0120-giac-3.js |
| renderHistory | 8021 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8060 | 4 | — | 0120-giac-3.js |
| drawOlder | 8064 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8079 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8083 | 12 | — | 0120-giac-3.js |
| historyItem | 8096 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8159 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8185 | 16 | — | 0120-giac-3.js |
| oneItems | 8207 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8208 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8209 | 11 | — | 0120-giac-3.js |
| oneLines | 8220 | 14 | — | 0120-giac-3.js |
| edgeFade | 8236 | 6 | — | 0120-giac-3.js |
| fadeSel | 8246 | 1 | — | 0120-giac-3.js |
| fadesIn | 8247 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8260 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8269 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8295 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8346 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8347 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8355 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8389 | 92 | — | 0120-giac-3.js |
| functionOfX | 8484 | 8 | — | 0120-giac-3.js |
| outerParens | 8493 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8512 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8571 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8581 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8591 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8604 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8608 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8620 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8622 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8635 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8638 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8658 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8664 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8665 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8672 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8702 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8703 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8707 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8725 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8843 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8890 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9076 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9138 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9170 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9191 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10305 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10319 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10322 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10328 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10329 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10346 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10350 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10351 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10363 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10373 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10435 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10475 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10604 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10646 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10653 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10654 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10666 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10667 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10668 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10669 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10675 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10701 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10709 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10775 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10817 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10826 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10835 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10844 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10854 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10868 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10884 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10889 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10901 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10902 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10904 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10907 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10913 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10925 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10926 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10928 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10935 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10953 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10964 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10969 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10983 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10998 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11012 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11013 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11015 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11058 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11076 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11084 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11105 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11106 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11118 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11131 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11165 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11179 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11333 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11342 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11360 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11369 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11390 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11396 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11417 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11423 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11433 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11448 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11480 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11485 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11524 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11553 | 17 | — | 0150-a-line-of-the.js |
| panel | 11572 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11617 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11686 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11694 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11715 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11720 | 14 | — | 0160-examples.js |
| runStarter | 11734 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11744 | 1 | — | 0160-examples.js |
| useExample | 11886 | 5 | — | 0160-examples.js |
| openExamples | 11891 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11925 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11960 | 7 | — | 0170-catalogs.js |
| catName | 12004 | 1 | — | 0170-catalogs.js |
| openCatalog | 12123 | 73 | — | 0170-catalogs.js |
| catalogRow | 12196 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12230 | 11 | — | 0170-catalogs.js |
| useItem | 12241 | 5 | — | 0170-catalogs.js |
| unitText | 12283 | 5 | — | 0170-catalogs.js |
| loadSugData | 12288 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12295 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12323 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12339 | 15 | — | 0170-catalogs.js |
| unitsIn | 12356 | 14 | — | 0170-catalogs.js |
| unitNote | 12370 | 1 | — | 0170-catalogs.js |
| conversionChips | 12405 | 13 | — | 0170-catalogs.js |
| nameChips | 12420 | 40 | — | 0170-catalogs.js |
| unitCategory | 12461 | 4 | — | 0170-catalogs.js |
| showSuggest | 12465 | 11 | — | 0170-catalogs.js |
| applySuggest | 12477 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12498 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12540 | 62 | — | 0170-catalogs.js |
| argContext | 12607 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12625 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12661 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12689 | 1 | — | 0180-plot.js |
| topParts | 12691 | 12 | — | 0180-plot.js |
| topEquals | 12704 | 9 | — | 0180-plot.js |
| lineItems | 12716 | 28 | — | 0180-plot.js |
| equal2dKey | 12748 | 1 | — | 0180-plot.js |
| equal2dFor | 12749 | 9 | — | 0180-plot.js |
| plotItems | 12758 | 7 | — | 0180-plot.js |
| itemDefines | 12768 | 1 | — | 0180-plot.js |
| boxKind | 12782 | 1 | — | 0180-plot.js |
| tRange | 12784 | 1 | — | 0180-plot.js |
| sampleCurve | 12786 | 27 | — | 0180-plot.js |
| marchCells | 12815 | 48 | — | 0180-plot.js |
| gridAxis | 12863 | 1 | — | 0180-plot.js |
| computeImplicit | 12865 | 50 | — | 0180-plot.js |
| implicitWindow | 12916 | 8 | — | 0180-plot.js |
| shownExpr | 12927 | 1 | — | 0180-plot.js |
| setItems | 12928 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12968 | 1 | — | 0190-sliders.js |
| sliderLetters | 12970 | 10 | — | 0190-sliders.js |
| withSliders | 12981 | 7 | — | 0190-sliders.js |
| sliderOf | 12991 | 9 | — | 0190-sliders.js |
| sliderSet | 13000 | 5 | — | 0190-sliders.js |
| sliderValues | 13005 | 5 | — | 0190-sliders.js |
| sliderShown | 13010 | 1 | — | 0190-sliders.js |
| sliderBox | 13013 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13141 | 22 | — | 0190-sliders.js |
| sliderGif | 13165 | 39 | — | 0190-sliders.js |
| frameWithBand | 13205 | 12 | — | 0190-sliders.js |
| closedCurve | 13219 | 6 | — | 0190-sliders.js |
| selfCrossings | 13231 | 35 | — | 0190-sliders.js |
| crossesItself | 13266 | 38 | — | 0190-sliders.js |
| overlapShare | 13307 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13343 | 1 | — | 0190-sliders.js |
| curveValue | 13344 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13360 | 23 | — | 0190-sliders.js |
| computeCurves | 13383 | 12 | — | 0190-sliders.js |
| curvesBox | 13396 | 8 | — | 0190-sliders.js |
| drawCurves | 13404 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13424 | 10 | — | 0190-sliders.js |
| openPlot | 13434 | 204 | — | 0190-sliders.js |
| openPlotWith | 13646 | 30 | — | 0190-sliders.js |
| askEngine | 13681 | 4 | — | 0190-sliders.js |
| askNumber | 13690 | 4 | — | 0190-sliders.js |
| askText | 13696 | 1 | — | 0190-sliders.js |
| withoutC | 13700 | 8 | — | 0190-sliders.js |
| applyPending | 13709 | 45 | — | 0190-sliders.js |
| compute | 13754 | 98 | — | 0190-sliders.js |
| autoView | 13852 | 50 | — | 0190-sliders.js |
| ctlRoom | 13903 | 4 | — | 0190-sliders.js |
| withoutRoom | 13908 | 5 | — | 0190-sliders.js |
| gifRoom | 13914 | 5 | — | 0190-sliders.js |
| niceStep | 13919 | 6 | — | 0190-sliders.js |
| engineNum | 13926 | 3 | — | 0190-sliders.js |
| fmt | 13930 | 7 | — | 0190-sliders.js |
| gridValues | 13939 | 8 | — | 0190-sliders.js |
| viewOk | 13948 | 4 | — | 0190-sliders.js |
| draw | 13952 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14063 | 27 | — | 0190-sliders.js |
| shortValue | 14092 | 10 | — | 0190-sliders.js |
| zoom | 14102 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14133 | 134 | — | 0190-sliders.js |
| showPoint | 14267 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14293 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14341 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14342 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14347 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14363 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14367 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14368 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14383 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14412 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14422 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14443 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14499 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14500 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14502 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14506 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14517 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14528 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14538 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14564 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14580 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14601 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14608 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14615 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14634 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14652 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14654 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14667 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14694 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14696 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14701 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14714 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14722 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14724 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14744 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14767 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14773 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14780 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14799 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14830 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14842 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14855 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14857 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14862 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14868 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14869 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14871 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14872 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14879 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14890 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14918 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14986 | 62 | — | 0230-area.js |
| syncAreaBox | 15049 | 8 | — | 0230-area.js |
| setAreaOpen | 15059 | 11 | — | 0230-area.js |
| revToggled | 15072 | 11 | — | 0230-area.js |
| revFailed | 15091 | 6 | — | 0230-area.js |
| revLit | 15097 | 1 | — | 0230-area.js |
| revTo3d | 15098 | 25 | — | 0230-area.js |
| revHint | 15125 | 13 | — | 0230-area.js |
| revReady | 15140 | 7 | — | 0230-area.js |
| buildShapes | 15151 | 27 | — | 0230-area.js |
| buildShapes2d | 15178 | 1 | — | 0230-area.js |
| drawShape2d | 15181 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15193 | 23 | — | 0230-area.js |
| areaG | 15216 | 1 | — | 0230-area.js |
| areaTyped | 15220 | 1 | — | 0230-area.js |
| areaPairChanged | 15221 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15293 | 16 | — | 0230-area.js |
| findCrossings | 15313 | 35 | — | 0230-area.js |
| crossingsOver | 15351 | 12 | — | 0230-area.js |
| niceNumber | 15365 | 14 | — | 0230-area.js |
| short | 15379 | 1 | — | 0230-area.js |
| numberPart | 15381 | 4 | — | 0230-area.js |
| splitRoots | 15386 | 8 | — | 0230-area.js |
| computeArea | 15397 | 11 | — | 0230-area.js |
| areaKey | 15409 | 4 | — | 0230-area.js |
| showAreaMode | 15413 | 7 | — | 0230-area.js |
| setAreaMode | 15420 | 11 | — | 0230-area.js |
| revealArea | 15432 | 9 | — | 0230-area.js |
| computeAreaOnly | 15442 | 75 | — | 0230-area.js |
| seriesY | 15519 | 11 | — | 0230-area.js |
| drawArea | 15530 | 88 | — | 0230-area.js |
| fmtK | 15619 | 5 | — | 0230-area.js |
| revState | 15625 | 4 | — | 0230-area.js |
| revUndoable | 15629 | 12 | — | 0230-area.js |
| revRestore | 15641 | 7 | — | 0230-area.js |
| revOpen | 15649 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15668 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15669 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15671 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15676 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15688 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15691 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15706 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15740 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15747 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15755 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15776 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15786 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15790 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15845 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15847 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15985 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16012 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16094 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16238 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16270 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16283 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16299 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16300 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16302 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16314 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16327 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16334 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16338 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16349 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16555 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16572 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16737 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16755 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16758 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16782 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16802 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16809 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16834 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16847 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16913 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17026 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17061 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17074 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17104 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17126 | 1 | — | 0260-volume.js |
| shapeTo3d | 17128 | 7 | — | 0260-volume.js |
| buildVolume3d | 17135 | 143 | — | 0260-volume.js |
| volumeAuto | 17280 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17292 | 6 | — | 0260-volume.js |
| drawSphere | 17300 | 26 | — | 0260-volume.js |
| clearVolume | 17327 | 8 | — | 0260-volume.js |
| setVolumeShade | 17337 | 15 | — | 0260-volume.js |
| solidNow | 17360 | 7 | — | 0260-volume.js |
| showSolidValues | 17367 | 17 | — | 0260-volume.js |
| solidRefresh | 17385 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17390 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17397 | 30 | — | 0260-volume.js |
| volumeSetup | 17428 | 10 | — | 0260-volume.js |
| realRegion | 17448 | 10 | — | 0260-volume.js |
| findRealRegion | 17458 | 58 | — | 0260-volume.js |
| signChanges | 17517 | 9 | — | 0260-volume.js |
| polar | 17526 | 1 | — | 0260-volume.js |
| regionExpr | 17529 | 6 | — | 0260-volume.js |
| regionNumeric | 17537 | 10 | — | 0260-volume.js |
| regionDigits | 17548 | 1 | — | 0260-volume.js |
| regionExact | 17554 | 1 | — | 0260-volume.js |
| regionIntegral | 17557 | 9 | — | 0260-volume.js |
| aboutValue | 17567 | 1 | — | 0260-volume.js |
| computeVolume | 17570 | 32 | — | 0260-volume.js |
| encOffer | 17605 | 9 | — | 0260-volume.js |
| computeSurface | 17616 | 64 | — | 0260-volume.js |
| encD | 17703 | 1 | — | 0260-volume.js |
| encGrid | 17705 | 5 | — | 0260-volume.js |
| encParts | 17711 | 22 | — | 0260-volume.js |
| encEdge | 17735 | 14 | — | 0260-volume.js |
| nearSimples | 17750 | 12 | — | 0260-volume.js |
| nearSimple | 17762 | 1 | — | 0260-volume.js |
| shiftSq | 17764 | 1 | — | 0260-volume.js |
| encValues | 17766 | 1 | — | 0260-volume.js |
| encRound | 17768 | 39 | — | 0260-volume.js |
| encRect | 17809 | 33 | — | 0260-volume.js |
| encSum | 17844 | 28 | — | 0260-volume.js |
| encNumeric | 17874 | 6 | — | 0260-volume.js |
| encText | 17881 | 12 | — | 0260-volume.js |
| encExpr | 17895 | 13 | — | 0260-volume.js |
| encIntegral | 17910 | 20 | — | 0260-volume.js |
| encRegion | 17933 | 34 | — | 0260-volume.js |
| computeEnclosed | 17968 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18058 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18059 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18072 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18084 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18105 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18107 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18207 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18280 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18297 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18297 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18299 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18306 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18321 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18329 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18335 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18369 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18379 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18391 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18475 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18481 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18490 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18562 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18564 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18573 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18598 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18629 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18695 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18715 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18728 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18739 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18740 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18746 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18796 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18797 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18803 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18827 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18836 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18867 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18874 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18877 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18884 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18902 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18906 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18930 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18937 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18942 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18943 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19127 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19140 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19190 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19198 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19214 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19248 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19266 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19267 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19274 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19280 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19292 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19297 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19312 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19331 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19352 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19402 | 10 | — | 0290-3d-plot-1.js |
| labText | 19413 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19416 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19417 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19428 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19443 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19448 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19467 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19482 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19511 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19513 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19515 | 1 | — | 0290-3d-plot-1.js |
| digits | 19517 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19527 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19531 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19538 | 29 | — | 0290-3d-plot-1.js |
| digText | 19568 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19577 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19579 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19581 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19585 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19597 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19677 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19686 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19702 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19709 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19882 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19909 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19938 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19959 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19971 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19984 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19997 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20055 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20058 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20087 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20165 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20196 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20237 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20282 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20289 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20295 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20304 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20309 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20315 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20316 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20317 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20321 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20322 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20323 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20331 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20383 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20407 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20464 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20494 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20525 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20549 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20556 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20611 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20618 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20829 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20848 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20891 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20894 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20895 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20897 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20901 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20907 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21022 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21071 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21091 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21226 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21239 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21296 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21417 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21582 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21625 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21825 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21846 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21848 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21859 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21878 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21909 | 1 | — | 0310-3d-plot-3.js |
| pp | 21911 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21914 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21921 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21931 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21938 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21976 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22016 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22024 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22031 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22061 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22063 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22070 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22087 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22101 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22176 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22291 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22361 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22390 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22443 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22468 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22527 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22539 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22791 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22795 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23578 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23591 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23612 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23643 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23863 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23864 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23866 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23875 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23876 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23878 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23881 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23882 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23888 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23899 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23900 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23913 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23946 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23960 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23980 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24003 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24027 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24048 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24063 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24083 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24109 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24119 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24143 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24156 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24182 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24719 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24725 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24727 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24746 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24804 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24808 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24814 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24822 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24834 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25038 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25041 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25044 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25045 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25046 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25072 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25079 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25091 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25100 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25120 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25143 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25149 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25153 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25172 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25210 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25254 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25288 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25290 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25291 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25297 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25299 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25311 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25324 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25336 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25347 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25366 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25379 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25401 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25408 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25420 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25425 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25470 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25498 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25513 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25550 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25618 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25838 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25863 | 14 | — | 0380-user-definitions.js |
| noteNames | 25878 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25894 | 27 | — | 0380-user-definitions.js |
| renameDef | 25925 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25934 | 1 | — | 0380-user-definitions.js |
| openDefs | 25935 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26083 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26091 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26110 | 9 | — | 0390-exchange-rates.js |
| openRates | 26119 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26153 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26163 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26164 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26173 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26184 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26194 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26238 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26259 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26271 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26284 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26297 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26298 | 28 | — | 0400-history-search-selection.js |
| selKey | 26331 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26332 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26356 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26381 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26389 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26418 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26426 | 12 | — | 0400-history-search-selection.js |
| selMore | 26438 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26511 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26516 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26528 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26529 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26545 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26554 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26579 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26604 | 12 | — | 0410-memory-keys.js |
| showMemory | 26616 | 6 | — | 0410-memory-keys.js |
| memOp | 26628 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26645 | 3 | — | 0410-memory-keys.js |
| memAdd | 26648 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26699 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26716 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26726 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26732 | 5 | — | 0420-what-is-new.js |
| closeNews | 26739 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26740 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26785 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26808 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26809 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26812 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26823 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26825 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26854 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26864 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26869 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26878 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26928 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26930 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26946 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26955 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26964 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26982 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27004 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27022 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27031 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27048 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27051 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27057 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27066 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27076 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27087 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27111 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27132 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27133 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27147 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27153 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27159 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27174 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27278 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27285 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27313 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27319 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27328 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27335 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27344 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27349 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27354 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27355 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27356 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27365 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27370 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27381 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27388 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27412 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27415 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27432 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27463 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27470 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27473 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27476 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27480 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27491 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27510 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27729 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27747 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27749 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27757 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27760 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27769 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27776 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27783 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27811 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27812 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27816 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27828 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27842 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27904 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27937 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28028 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28041 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28074 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28137 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28139 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28175 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28190 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28192 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28193 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28200 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28200 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28202 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28203 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28204 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28206 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28208 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28221 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28235 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28296 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28306 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28316 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28419 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28494 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28544 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28617 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28657 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28662 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28668 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28726 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28733 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28735 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28755 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28756 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28757 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28759 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28762 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28763 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28809 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28824 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28828 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28834 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28840 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28886 | 1 | — | 0450-conversion.js |
| fuelFrom | 28887 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28890 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28909 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28911 | 5 | — | 0460-statistics-1.js |
| statNum | 28917 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28932 | 5 | — | 0460-statistics-1.js |
| statVal | 28941 | 4 | — | 0460-statistics-1.js |
| statPlain | 28953 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28964 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28976 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28988 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29001 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29008 | 4 | — | 0460-statistics-1.js |
| statMedian | 29018 | 1 | — | 0460-statistics-1.js |
| statSum | 29022 | 5 | — | 0460-statistics-1.js |
| statOne | 29028 | 17 | — | 0460-statistics-1.js |
| allSame | 29048 | 1 | — | 0460-statistics-1.js |
| statLine | 29051 | 17 | — | 0460-statistics-1.js |
| statR2 | 29070 | 10 | — | 0460-statistics-1.js |
| statModels | 29081 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29200 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29210 | 14 | — | 0460-statistics-1.js |
| slipKey | 29252 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29254 | 155 | — | 0460-statistics-1.js |
| importDecode | 29424 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29441 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29462 | 7 | — | 0460-statistics-1.js |
| importParse | 29470 | 33 | — | 0460-statistics-1.js |
| importFailText | 29503 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29514 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29529 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29604 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29628 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29634 | 2 | — | 0460-statistics-1.js |
| noteWord | 29638 | 1 | — | 0460-statistics-1.js |
| noteUses | 29640 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29654 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30330 | 9 | — | 0460-statistics-1.js |
| DISTS | 30340 | 7 | — | 0460-statistics-1.js |
| distCheck | 30349 | 7 | — | 0460-statistics-1.js |
| distPdf | 30357 | 14 | — | 0460-statistics-1.js |
| distMoments | 30392 | 7 | — | 0470-statistics-2.js |
| distRange | 30399 | 8 | — | 0470-statistics-2.js |
| distExpr | 30413 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30430 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30473 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30501 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30517 | 8 | — | 0470-statistics-2.js |
| tickNum | 30525 | 1 | — | 0470-statistics-2.js |
| binStep | 30529 | 10 | — | 0470-statistics-2.js |
| statPoly | 30540 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30561 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30563 | 1 | — | 0470-statistics-2.js |
| statsNow | 30569 | 1 | — | 0470-statistics-2.js |
| statsWith | 30576 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30588 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30611 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30625 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31363 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31750 | 1 | — | 0480-tools-1.js |
| toolMatches | 31751 | 6 | — | 0480-tools-1.js |
| toolTexts | 31762 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31775 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31784 | 4 | — | 0480-tools-1.js |
| toolMoment | 31793 | 1 | — | 0480-tools-1.js |
| toolCopy | 31794 | 1 | — | 0480-tools-1.js |
| toolKeep | 31795 | 1 | — | 0480-tools-1.js |
| toolMemo | 31797 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31798 | 1 | — | 0480-tools-1.js |
| itApi | 31799 | 8 | — | 0480-tools-1.js |
| loadCAD | 31808 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31814 | 4 | — | 0480-tools-1.js |
| cadApi | 31818 | 12 | — | 0480-tools-1.js |
| openCAD | 31830 | 4 | — | 0480-tools-1.js |
| pickCad | 31836 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31861 | 8 | — | 0480-tools-1.js |
| cadArrived | 31869 | 26 | — | 0480-tools-1.js |
| loadAR | 31896 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31899 | 4 | — | 0480-tools-1.js |
| arApi | 31905 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31912 | 3 | — | 0480-tools-1.js |
| loadTech | 31918 | 4 | — | 0480-tools-1.js |
| jsonOf | 31922 | 1 | — | 0480-tools-1.js |
| techApi | 31923 | 23 | — | 0480-tools-1.js |
| openTech | 31946 | 3 | — | 0480-tools-1.js |
| addToolLine | 31951 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31965 | 1 | — | 0480-tools-1.js |
| itKindOf | 31970 | 15 | — | 0480-tools-1.js |
| itWork | 31985 | 4 | — | 0480-tools-1.js |
| itPreview | 31990 | 8 | — | 0480-tools-1.js |
| itCommit | 31999 | 8 | — | 0480-tools-1.js |
| updateItBand | 32010 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32026 | 3 | — | 0480-tools-1.js |
| useTool | 32029 | 11 | — | 0480-tools-1.js |
| toolRow | 32040 | 5 | — | 0480-tools-1.js |
| openTools | 32045 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32111 | 2 | — | 0480-tools-1.js |
| PV | 32114 | 23 | — | 0480-tools-1.js |
| PHYS | 32139 | 144 | — | 0480-tools-1.js |
| sigDigits | 32284 | 8 | — | 0480-tools-1.js |
| sigRound | 32294 | 13 | — | 0480-tools-1.js |
| unitShow | 32308 | 1 | — | 0480-tools-1.js |
| supNum | 32309 | 1 | — | 0480-tools-1.js |
| unitDim | 32312 | 8 | — | 0480-tools-1.js |
| physValue | 32322 | 14 | — | 0480-tools-1.js |
| physParse | 32337 | 6 | — | 0480-tools-1.js |
| physSolve | 32344 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32385 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32586 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32587 | 1 | — | 0480-tools-1.js |
| prRng | 32590 | 5 | — | 0480-tools-1.js |
| prGcd | 32595 | 1 | — | 0480-tools-1.js |
| prQ | 32596 | 1 | — | 0480-tools-1.js |
| prQtext | 32597 | 1 | — | 0480-tools-1.js |
| prPoly | 32600 | 9 | — | 0480-tools-1.js |
| prMake | 32610 | 75 | — | 0480-tools-1.js |
| prSteps | 32686 | 1 | — | 0480-tools-1.js |
| prAsk | 32687 | 6 | — | 0480-tools-1.js |
| prAnswer | 32694 | 8 | — | 0480-tools-1.js |
| prParts | 32703 | 7 | — | 0480-tools-1.js |
| prJudge | 32711 | 23 | — | 0480-tools-1.js |
| prHint | 32735 | 11 | — | 0480-tools-1.js |
| prRedo | 32746 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32747 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32748 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32752 | 2 | — | 0480-tools-1.js |
| prIsIT | 32754 | 1 | — | 0480-tools-1.js |
| prSub | 32755 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32756 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32757 | 76 | — | 0480-tools-1.js |
| prAskIT | 32833 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32859 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32871 | 18 | — | 0480-tools-1.js |
| prHintIT | 32890 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32918 | 32 | — | 0480-tools-1.js |
| itGoName | 33066 | 6 | — | 0490-tools-2.js |
| itGo | 33072 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33077 | 23 | — | 0490-tools-2.js |
| openITIndex | 33100 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33114 | 13 | — | 0490-tools-2.js |
| prPrint | 33127 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33137 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33247 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33331 | 1 | — | 0490-tools-2.js |
| cardOf | 33340 | 1 | — | 0490-tools-2.js |
| levelName | 33341 | 1 | — | 0490-tools-2.js |
| openLearn | 33342 | 30 | — | 0490-tools-2.js |
| cardGraph | 33373 | 34 | — | 0490-tools-2.js |
| cardExample | 33411 | 18 | — | 0490-tools-2.js |
| cardSection | 33429 | 1 | — | 0490-tools-2.js |
| symLearned | 33446 | 1 | — | 0490-tools-2.js |
| symDictInto | 33447 | 26 | — | 0490-tools-2.js |
| symExample | 33477 | 7 | — | 0490-tools-2.js |
| symSlider | 33485 | 25 | — | 0490-tools-2.js |
| openSymCard | 33511 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33538 | 33 | — | 0490-tools-2.js |
| openCard | 33572 | 34 | — | 0490-tools-2.js |
| autoArgs | 33607 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33617 | 27 | — | 0490-tools-2.js |
| keyWhere | 33648 | 8 | — | 0490-tools-2.js |
| howShown | 33656 | 1 | — | 0490-tools-2.js |
| howGo | 33657 | 1 | — | 0490-tools-2.js |
| howRow | 33658 | 9 | — | 0490-tools-2.js |
| cardForLine | 33668 | 24 | — | 0490-tools-2.js |
| cardKeys | 33693 | 1 | — | 0490-tools-2.js |
| cardHow | 33698 | 7 | — | 0490-tools-2.js |
| lsE | 33706 | 1 | — | 0490-tools-2.js |
| lsS | 33707 | 1 | — | 0490-tools-2.js |
| ownText | 33709 | 1 | — | 0490-tools-2.js |
| lessonFill | 33720 | 10 | — | 0490-tools-2.js |
| prHow | 33732 | 1 | — | 0490-tools-2.js |
| unitSheet | 33735 | 10 | — | 0490-tools-2.js |
| newestLine | 33748 | 1 | — | 0490-tools-2.js |
| openToolId | 33749 | 1 | — | 0490-tools-2.js |
| open3dTry | 33750 | 7 | — | 0490-tools-2.js |
| needLine | 33757 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33758 | 36 | — | 0490-tools-2.js |
| openAppCard | 33794 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33813 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33818 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33826 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33838 | 8 | — | 0500-lists.js |
| openLists | 33846 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33856 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33923 | 2 | — | 0510-result-actions.js |
| copyActs | 33925 | 1 | — | 0510-result-actions.js |
| valueSheet | 33926 | 6 | — | 0510-result-actions.js |
| resultSheet | 33940 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33953 | 7 | — | 0510-result-actions.js |
| keepResult | 33967 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34140 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34345 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34382 | 11 | — | 0520-settings.js |
| fitBar | 34399 | 8 | — | 0520-settings.js |
| fitEntry | 34417 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34433 | 10 | — | 0520-settings.js |
| precisionSheet | 34444 | 14 | — | 0520-settings.js |
| cycle | 34458 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34484 | 5 | — | 0530-about.js |
| shareApp | 34490 | 6 | — | 0530-about.js |
| sendFeedback | 34498 | 9 | — | 0530-about.js |
| openAbout | 34507 | 51 | — | 0530-about.js |
| loadLicenses | 34559 | 10 | — | 0530-about.js |
| openLicenses | 34569 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34599 | 1 | — | 0540-pro.js |
| proPrompt | 34605 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34642 | 5 | — | 0540-pro.js |
| openTerms | 34650 | 1 | — | 0540-pro.js |
| cautionLine | 34656 | 4 | — | 0540-pro.js |
| joinSentences | 34661 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34666 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34678 | 1 | — | 0540-pro.js |
| PRO_LINE | 34680 | 24 | — | 0540-pro.js |
| PRO_INFO | 34705 | 32 | — | 0540-pro.js |
| proFeatures | 34741 | 7 | — | 0540-pro.js |
| proIco | 34771 | 6 | — | 0540-pro.js |
| freeFeatures | 34778 | 6 | — | 0540-pro.js |
| openPro | 34784 | 7 | — | 0540-pro.js |
| proStrip | 34795 | 18 | — | 0540-pro.js |
| fillPro | 34813 | 78 | — | 0540-pro.js |
| buyPro | 34891 | 4 | — | 0540-pro.js |
| restorePro | 34895 | 5 | — | 0540-pro.js |
| proChanged | 34901 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34917 | 30 | — | 0550-export.js |
| plainNumber | 34952 | 4 | — | 0550-export.js |
| clearHistImport | 34964 | 4 | histImport | 0550-export.js |
| importHistory | 34968 | 6 | histImport | 0550-export.js |
| csvContext | 34989 | 6 | — | 0550-export.js |
| readContext | 34995 | 13 | — | 0550-export.js |
| mapSnapshot | 35008 | 1 | — | 0550-export.js |
| fitFormOk | 35013 | 1 | — | 0550-export.js |
| histArith | 35019 | 28 | — | 0550-export.js |
| histValueOk | 35047 | 1 | — | 0550-export.js |
| histDec | 35055 | 1 | — | 0550-export.js |
| histKindCell | 35063 | 1 | — | 0550-export.js |
| histValueCell | 35070 | 1 | — | 0550-export.js |
| histSolFits | 35073 | 9 | — | 0550-export.js |
| histValueFits | 35085 | 21 | — | 0550-export.js |
| histToolFromFile | 35110 | 15 | — | 0550-export.js |
| histKeyExpr | 35126 | 1 | — | 0550-export.js |
| histFromComma | 35128 | 7 | — | 0550-export.js |
| histFromFile | 35139 | 6 | — | 0550-export.js |
| histExprFromFile | 35148 | 4 | — | 0550-export.js |
| histMinute | 35154 | 1 | — | 0550-export.js |
| histFileSame | 35167 | 23 | — | 0550-export.js |
| histAnswerKey | 35193 | 6 | — | 0550-export.js |
| histSameLine | 35202 | 2 | — | 0550-export.js |
| renumberRead | 35208 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35223 | 6 | — | 0550-export.js |
| parseHistoryFile | 35230 | 91 | — | 0550-export.js |
| histCsvKey | 35346 | 1 | — | 0550-export.js |
| readHistoryFile | 35355 | 85 | histPinned | 0550-export.js |
| historyFileText | 35444 | 1 | — | 0550-export.js |
| exportHistory | 35447 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35478 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35483 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35491 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35501 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35507 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35516 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35534 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35564 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35587 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35594 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35629 | 7 | — | 0570-back-pause.js |
| resetKeys | 35640 | 5 | — | 0570-back-pause.js |
| resetSheet | 35645 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35670 | 12 | — | 0570-back-pause.js |
| undoReady | 35684 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35688 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35690 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35693 | 7 | — | 0570-back-pause.js |
| resetAll | 35700 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35730 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35739 | 23 | — | 0570-back-pause.js |
| defsOf | 35762 | 1 | — | 0570-back-pause.js |
| namesGone | 35764 | 10 | — | 0570-back-pause.js |
| putBackLater | 35777 | 7 | — | 0570-back-pause.js |
| lostSheet | 35786 | 10 | — | 0570-back-pause.js |
| resetUndo | 35796 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35857 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35866 | 4 | — | 0570-back-pause.js |
| plainObj | 35870 | 1 | — | 0570-back-pause.js |
| keptInner | 35872 | 1 | — | 0570-back-pause.js |
| nameOk | 35874 | 1 | — | 0570-back-pause.js |
| textOk | 35875 | 1 | — | 0570-back-pause.js |
| defVarOk | 35876 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35877 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35880 | 2 | — | 0570-back-pause.js |
| backupValue | 35883 | 57 | — | 0570-back-pause.js |
| backupCheck | 35943 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35992 | 4 | — | 0570-back-pause.js |
| utf8Size | 36017 | 10 | — | 0570-back-pause.js |
| megabytes | 36027 | 1 | — | 0570-back-pause.js |
| groupedInt | 36028 | 1 | — | 0570-back-pause.js |
| backupOver | 36030 | 35 | — | 0570-back-pause.js |
| backupData | 36066 | 24 | — | 0570-back-pause.js |
| backupExport | 36090 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36127 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36141 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36159 | 13 | — | 0570-back-pause.js |
| backupArrived | 36173 | 7 | — | 0570-back-pause.js |
| backupSheet | 36181 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36211 | 1 | — | 0570-back-pause.js |
| defineEach | 36213 | 12 | — | 0570-back-pause.js |
| backupApply | 36225 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36276 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36277 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36310 | 3 | — | 0580-boot.js |
| activeSkin | 36313 | 1 | — | 0580-boot.js |
| skinFace | 36315 | 6 | — | 0580-boot.js |
| openSettingAt | 36322 | 8 | — | 0580-boot.js |
| openThemes | 36331 | 5 | — | 0580-boot.js |
| closeSkinTip | 36341 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36342 | 21 | skinTip | 0580-boot.js |
| tellBars | 36366 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36376 | 7 | — | 0580-boot.js |
| addKeyHint | 36384 | 4 | — | 0580-boot.js |
| syncKeyHints | 36388 | 6 | — | 0580-boot.js |
| fitKeyHints | 36396 | 13 | — | 0580-boot.js |
| applyTheme | 36410 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36441 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36465 | 20 | — | 0580-boot.js |
| chooseLanguage | 36488 | 5 | — | 0580-boot.js |
| langAutoLabel | 36494 | 5 | — | 0580-boot.js |
| langAutoNote | 36499 | 1 | — | 0580-boot.js |
| setLanguage | 36500 | 25 | — | 0580-boot.js |
| boot | 36549 | 28 | — | 0580-boot.js |
| startupMark | 36582 | 8 | — | 0580-boot.js |
| startEngine | 36590 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
