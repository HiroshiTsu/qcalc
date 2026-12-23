# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,685、ページの関数の一番上の関数 1,610、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22819 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30662 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29696 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24206 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5189 | 255 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22563 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25642 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27572 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13444 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34178 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16373 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24858 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21649 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32423 | 193 | tools | 0480-tools-1.js |
| openWhole | 8900 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18967 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31400 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20642 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19733 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16596 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21441 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29296 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11189 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32176 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17159 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25982 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16118 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15871 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14146 | 134 | sliders (1.15.0) | 0190-sliders.js |
| casTry | 4686 | 133 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11350 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1714 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2706 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27806 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1581 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10630 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1721 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2211 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2447 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26152 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8029 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2671 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26280 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29569 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1718 | 46 | 2 | keepLine, releaseKept |
| histSel | 1696 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1723 | 7 | 2 | liveCell, liveCellOff |
| page | 2005 | 7 | 2 | setPage, settingsChanged |
| sugData | 12266 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1698 | 5 | 2 | memAdd, memOp |
| backupTip | 36313 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1696 | 4 | 2 | closeNews, showNews |
| fromBand | 1724 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 5166 | 3 | 2 | commit, commitWork |
| stopping | 5166 | 3 | 2 | commit, commitWork |
| skinTip | 36378 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1696 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1723 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1794 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1722 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5166 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11723 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12266 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34999 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 45 | 1 | applyNumFmt |
| commaMode | 895 | 34 | 1 | applyNumFmt |
| engineReady | 3266 | 11 | 1 | startEngine |
| ansNos | 1598 | 9 | 1 | setAnsNos |
| PRO | 1147 | 6 | 1 | proChanged |
| keysFolded | 2255 | 6 | 1 | foldKeys |
| dualKeys | 2211 | 5 | 1 | applyDualKeys |
| histTouching | 1737 | 4 | 1 | histTouchEnd |
| rpnKeys | 2164 | 4 | 1 | buildKeypad |
| digitsSeen | 27009 | 4 | 1 | digitsMark |
| histReveal | 1727 | 3 | 1 | revealHistLine |
| pinch | 1854 | 3 | 1 | bindPinch |
| engineName | 34512 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1722 | 2 | 1 | showPreview |
| progEl | 2383 | 2 | 1 | progBand |
| previewTimer | 3266 | 2 | 1 | exprChanged |
| busyTimer | 5166 | 2 | 1 | commitWork |
| flashTimer | 5465 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 775 | 1 | 1 | applyTextSize |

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
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 4 | — | 0020-helpers.js |
| copyText | 390 | 4 | — | 0020-helpers.js |
| openUrl | 394 | 4 | — | 0020-helpers.js |
| manualLang | 408 | 1 | — | 0020-helpers.js |
| manualUrl | 409 | 1 | — | 0020-helpers.js |
| manualPdf | 410 | 1 | — | 0020-helpers.js |
| loadManual | 411 | 11 | — | 0020-helpers.js |
| openManualWeb | 423 | 4 | — | 0020-helpers.js |
| openManual | 428 | 13 | — | 0020-helpers.js |
| renderManual | 441 | 32 | — | 0020-helpers.js |
| manualGo | 473 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 573 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 753 | 1 | — | 0040-settings.js |
| clampText | 754 | 1 | — | 0040-settings.js |
| textFactor | 755 | 1 | — | 0040-settings.js |
| textScale | 756 | 1 | — | 0040-settings.js |
| histScale | 757 | 1 | — | 0040-settings.js |
| wrapMode | 765 | 1 | — | 0040-settings.js |
| wrapChars | 766 | 1 | — | 0040-settings.js |
| applyWrap | 767 | 5 | — | 0040-settings.js |
| applyTextSize | 776 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 792 | 5 | refitT | 0040-settings.js |
| setTextFactor | 799 | 8 | — | 0040-settings.js |
| saveSettings | 857 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 877 | 4 | — | 0050-number-format.js |
| localeFormat | 884 | 11 | — | 0050-number-format.js |
| groupLike | 902 | 14 | — | 0050-number-format.js |
| applyNumFmt | 917 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 949 | 14 | — | 0050-number-format.js |
| isDigit | 963 | 1 | — | 0050-number-format.js |
| ungroupDots | 969 | 5 | — | 0050-number-format.js |
| toInternal | 974 | 10 | — | 0050-number-format.js |
| basedPoint | 985 | 1 | — | 0050-number-format.js |
| toDisplay | 987 | 8 | — | 0050-number-format.js |
| mathSource | 1012 | 13 | — | 0050-number-format.js |
| commaMath | 1026 | 17 | — | 0050-number-format.js |
| decSign | 1044 | 1 | — | 0050-number-format.js |
| digitSpaces | 1056 | 23 | — | 0050-number-format.js |
| groupedRun | 1082 | 11 | — | 0050-number-format.js |
| barsProblem | 1096 | 5 | — | 0050-number-format.js |
| formatProblem | 1102 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1148 | 8 | — | 0060-pro.js |
| proOffered | 1156 | 1 | — | 0060-pro.js |
| hasPro | 1157 | 1 | — | 0060-pro.js |
| proGate | 1228 | 6 | — | 0060-pro.js |
| maxPrecision | 1234 | 1 | — | 0060-pro.js |
| try3dLeft | 1244 | 4 | — | 0060-pro.js |
| can3d | 1248 | 1 | — | 0060-pro.js |
| may3d | 1250 | 1 | — | 0060-pro.js |
| open3dOk | 1252 | 6 | — | 0060-pro.js |
| startTry3d | 1258 | 6 | — | 0060-pro.js |
| endTry3d | 1265 | 7 | — | 0060-pro.js |
| showTry3d | 1272 | 1 | — | 0060-pro.js |
| trycadLeft | 1277 | 1 | — | 0060-pro.js |
| trycadMark | 1281 | 1 | — | 0060-pro.js |
| trycadWasOn | 1282 | 1 | — | 0060-pro.js |
| cadOk | 1283 | 12 | — | 0060-pro.js |
| endTrycad | 1295 | 6 | — | 0060-pro.js |
| left3d | 1303 | 6 | — | 0060-pro.js |
| reviewApi | 1333 | 4 | — | 0060-pro.js |
| reviewRec | 1337 | 1 | — | 0060-pro.js |
| installTime | 1345 | 6 | — | 0060-pro.js |
| reviewWhy | 1352 | 22 | — | 0060-pro.js |
| reviewMoment | 1375 | 6 | — | 0060-pro.js |
| askReview | 1381 | 6 | — | 0060-pro.js |
| reviewNote | 1387 | 1 | — | 0060-pro.js |
| noteUse | 1393 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1398 | 9 | — | 0060-pro.js |
| reviewDone | 1408 | 7 | — | 0060-pro.js |
| decimalsOnly | 1422 | 1 | — | 0060-pro.js |
| optsFor | 1423 | 4 | — | 0060-pro.js |
| addNotes | 1430 | 4 | — | 0060-pro.js |
| exactBeside | 1437 | 4 | — | 0060-pro.js |
| plainerForms | 1441 | 17 | — | 0060-pro.js |
| engineOpts | 1458 | 7 | — | 0060-pro.js |
| timeLimit | 1488 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1506 | 14 | — | 0070-history.js |
| histLineCheck | 1546 | 16 | — | 0070-history.js |
| validAnsNo | 1562 | 1 | — | 0070-history.js |
| histNoOf | 1580 | 1 | — | 0070-history.js |
| numberLines | 1583 | 6 | histNo | 0070-history.js |
| ansSkip | 1597 | 1 | — | 0070-history.js |
| setAnsNos | 1606 | 4 | ansNos | 0070-history.js |
| ansOf | 1612 | 13 | — | 0070-history.js |
| ansFollowHistory | 1627 | 12 | — | 0070-history.js |
| ansNowIndex | 1640 | 6 | — | 0070-history.js |
| ansNowAt | 1647 | 6 | — | 0070-history.js |
| toAsk | 1668 | 1 | — | 0070-history.js |
| askUses | 1669 | 16 | — | 0070-history.js |
| saveHistoryNow | 1686 | 1 | — | 0070-history.js |
| trimHistory | 1689 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1748 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1754 | 1 | — | 0080-elements-1.js |
| histUser | 1755 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1756 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1782 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1797 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1808 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1830 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1836 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1855 | 1 | — | 0080-elements-1.js |
| pinchApply | 1858 | 9 | — | 0080-elements-1.js |
| freezeLong | 1871 | 9 | — | 0080-elements-1.js |
| thawLong | 1880 | 1 | — | 0080-elements-1.js |
| bindPinch | 1881 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1991 | 1 | — | 0080-elements-1.js |
| makeKey | 2030 | 44 | — | 0080-elements-1.js |
| bindPress | 2077 | 26 | — | 0080-elements-1.js |
| openVarPop | 2106 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2120 | 1 | — | 0080-elements-1.js |
| symPage | 2124 | 23 | — | 0080-elements-1.js |
| symFields | 2148 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2165 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2213 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2236 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2237 | 12 | — | 0080-elements-1.js |
| foldKeys | 2256 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2272 | 35 | — | 0080-elements-1.js |
| setPage | 2307 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2320 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2333 | 9 | — | 0080-elements-1.js |
| progOn | 2353 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2354 | 4 | — | 0080-elements-1.js |
| progType | 2359 | 7 | — | 0080-elements-1.js |
| progInt | 2367 | 5 | — | 0080-elements-1.js |
| progParts | 2372 | 11 | — | 0080-elements-1.js |
| progBand | 2384 | 10 | progEl | 0080-elements-1.js |
| progSave | 2394 | 1 | — | 0080-elements-1.js |
| rpnClean | 2410 | 10 | — | 0080-elements-1.js |
| rpnItem | 2421 | 8 | — | 0080-elements-1.js |
| rpnLine | 2430 | 1 | — | 0080-elements-1.js |
| rpnFill | 2432 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2439 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2446 | 1 | — | 0080-elements-1.js |
| rpnSave | 2448 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2449 | 1 | — | 0080-elements-1.js |
| rpnKey | 2453 | 7 | — | 0080-elements-1.js |
| rpnArg | 2463 | 14 | — | 0080-elements-1.js |
| rpnWork | 2480 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2490 | 1 | — | 0080-elements-1.js |
| rpnTake | 2491 | 15 | — | 0080-elements-1.js |
| rpnOp | 2506 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2531 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2542 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2553 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2559 | 7 | — | 0080-elements-1.js |
| rpnShown | 2570 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2583 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2614 | 6 | — | 0080-elements-1.js |
| progRefresh | 2621 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2626 | 37 | — | 0080-elements-1.js |
| offerUndo | 2672 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2677 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2695 | 8 | — | 0080-elements-1.js |
| tgt | 2707 | 1 | — | 0080-elements-1.js |
| targetChanged | 2708 | 1 | — | 0080-elements-1.js |
| boxSelected | 2710 | 1 | — | 0080-elements-1.js |
| insert | 2711 | 32 | — | 0080-elements-1.js |
| naturalKey | 2748 | 17 | — | 0080-elements-1.js |
| naturalMove | 2767 | 11 | — | 0080-elements-1.js |
| mlOn | 2785 | 1 | — | 0080-elements-1.js |
| mlSetup | 2796 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2825 | 1 | — | 0080-elements-1.js |
| mlFromField | 2828 | 12 | — | 0080-elements-1.js |
| mlChanged | 2841 | 12 | — | 0080-elements-1.js |
| mlWords | 2854 | 5 | — | 0080-elements-1.js |
| mlTeX | 2864 | 15 | — | 0080-elements-1.js |
| mlInsert | 2880 | 11 | — | 0080-elements-1.js |
| mlAction | 2892 | 9 | — | 0080-elements-1.js |
| action | 2901 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2991 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3109 | 14 | — | 0080-elements-1.js |
| autosize | 3123 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3145 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3152 | 15 | — | 0080-elements-1.js |
| revealX | 3167 | 15 | — | 0080-elements-1.js |
| focusExpr | 3182 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3200 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3233 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3249 | 7 | — | 0090-elements-2.js |
| normalizeField | 3256 | 7 | — | 0090-elements-2.js |
| noteField | 3273 | 9 | — | 0090-elements-2.js |
| stepField | 3282 | 13 | — | 0090-elements-2.js |
| syncTyping | 3297 | 1 | — | 0090-elements-2.js |
| exprChanged | 3298 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3319 | 1 | — | 0090-elements-2.js |
| asRead | 3320 | 1 | — | 0090-elements-2.js |
| treeProblem | 3322 | 16 | — | 0090-elements-2.js |
| isOpen | 3339 | 1 | — | 0090-elements-2.js |
| updateMathView | 3343 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3373 | 8 | — | 0090-elements-2.js |
| mathMarks | 3384 | 9 | — | 0090-elements-2.js |
| naturalSource | 3396 | 8 | — | 0090-elements-2.js |
| revealAt | 3404 | 10 | — | 0090-elements-2.js |
| revealIn | 3415 | 5 | — | 0090-elements-2.js |
| inputNotes | 3452 | 74 | — | 0090-elements-2.js |
| withNotes | 3528 | 10 | — | 0090-elements-2.js |
| previewFor | 3540 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3565 | 9 | — | 0090-elements-2.js |
| previewRefs | 3577 | 9 | — | 0090-elements-2.js |
| runPreview | 3586 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3623 | 16 | — | 0090-elements-2.js |
| shownText | 3640 | 6 | — | 0090-elements-2.js |
| displayResult | 3646 | 6 | — | 0090-elements-2.js |
| copyResultText | 3654 | 5 | — | 0090-elements-2.js |
| latexOf | 3662 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3696 | 20 | — | 0090-elements-2.js |
| ungroupText | 3718 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3724 | 4 | — | 0090-elements-2.js |
| resultText | 3728 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3739 | 40 | — | 0090-elements-2.js |
| supText | 3792 | 1 | — | 0090-elements-2.js |
| topApprox | 3794 | 13 | — | 0090-elements-2.js |
| resultLines | 3808 | 7 | — | 0090-elements-2.js |
| hasUnits | 3816 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3822 | 7 | — | 0090-elements-2.js |
| numberNodes | 3832 | 41 | — | 0090-elements-2.js |
| plainInto | 3874 | 14 | — | 0090-elements-2.js |
| groupText | 3894 | 14 | — | 0090-elements-2.js |
| mathWords | 3912 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3976 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4007 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4044 | 7 | — | 0090-elements-2.js |
| showResult | 4051 | 20 | — | 0090-elements-2.js |
| showReply | 4071 | 1 | — | 0090-elements-2.js |
| fitLines | 4074 | 27 | — | 0090-elements-2.js |
| isMathWord | 4104 | 1 | — | 0090-elements-2.js |
| mathResult | 4107 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4247 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4248 | 6 | — | 0090-elements-2.js |
| localMessage | 4254 | 13 | — | 0090-elements-2.js |
| sayable | 4275 | 1 | — | 0090-elements-2.js |
| POLE | 4276 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4277 | 1 | — | 0090-elements-2.js |
| typedCall | 4279 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4283 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4294 | 1 | — | 0100-giac-1.js |
| casKind | 4298 | 4 | — | 0100-giac-1.js |
| lateReply | 4302 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4304 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4315 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4316 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4326 | 7 | — | 0100-giac-1.js |
| casHint | 4334 | 13 | — | 0100-giac-1.js |
| casLoad | 4350 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4354 | 9 | — | 0100-giac-1.js |
| casFailText | 4365 | 1 | — | 0100-giac-1.js |
| casPlain | 4372 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4373 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4378 | 6 | — | 0100-giac-1.js |
| casSame | 4386 | 5 | — | 0100-giac-1.js |
| casNum | 4407 | 7 | — | 0100-giac-1.js |
| casClose | 4416 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4420 | 1 | — | 0100-giac-1.js |
| listOf | 4421 | 1 | — | 0100-giac-1.js |
| casCheck | 4422 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4529 | 4 | — | 0100-giac-1.js |
| casDefinite | 4538 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4590 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4620 | 21 | — | 0100-giac-1.js |
| topSplit | 4642 | 9 | — | 0100-giac-1.js |
| casAngled | 4656 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4662 | 12 | — | 0100-giac-1.js |
| casSigned | 4677 | 9 | — | 0100-giac-1.js |
| casTry | 4686 | 133 | casUsed | 0100-giac-1.js |
| withGiac | 4824 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4845 | 64 | — | 0100-giac-1.js |
| whyNone | 4910 | 6 | — | 0100-giac-1.js |
| topArgs | 4917 | 10 | — | 0100-giac-1.js |
| orderNote | 4929 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4932 | 1 | — | 0100-giac-1.js |
| engineForm | 4933 | 1 | — | 0100-giac-1.js |
| exactAgain | 4944 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4955 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4993 | 15 | — | 0100-giac-1.js |
| quantityName | 5008 | 1 | — | 0100-giac-1.js |
| dimText | 5010 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5022 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5027 | 25 | — | 0100-giac-1.js |
| showPreview | 5060 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5072 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5073 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5074 | 36 | — | 0100-giac-1.js |
| inchHint | 5113 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5124 | 1 | — | 0100-giac-1.js |
| symbolNote | 5127 | 20 | — | 0100-giac-1.js |
| inchNote | 5147 | 11 | — | 0100-giac-1.js |
| cutMessage | 5159 | 6 | — | 0100-giac-1.js |
| commit | 5177 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5189 | 255 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5459 | 1 | — | 0100-giac-1.js |
| keptStale | 5460 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5462 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5466 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5473 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5517 | 19 | — | 0100-giac-1.js |
| releaseKept | 5538 | 31 | kept | 0100-giac-1.js |
| keptCut | 5575 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5623 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5647 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5657 | 16 | — | 0100-giac-1.js |
| definitionMade | 5673 | 24 | — | 0100-giac-1.js |
| setInput | 5697 | 11 | — | 0100-giac-1.js |
| hasAns | 5714 | 1 | — | 0110-giac-2.js |
| ansResolved | 5715 | 14 | — | 0110-giac-2.js |
| ansAgain | 5734 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5758 | 7 | — | 0110-giac-2.js |
| announce | 5790 | 7 | — | 0110-giac-2.js |
| formBoxes | 5823 | 1 | — | 0110-giac-2.js |
| cfRow | 5825 | 1 | — | 0110-giac-2.js |
| cfCol | 5826 | 1 | — | 0110-giac-2.js |
| cfOp | 5827 | 1 | — | 0110-giac-2.js |
| cfBig | 5828 | 1 | — | 0110-giac-2.js |
| cfT | 5829 | 1 | — | 0110-giac-2.js |
| cfLbl | 5830 | 1 | — | 0110-giac-2.js |
| textWidth | 5930 | 1 | — | 0110-giac-2.js |
| cfTeX | 5932 | 1 | — | 0110-giac-2.js |
| renderTeX | 5933 | 4 | — | 0110-giac-2.js |
| scanBox | 5941 | 11 | — | 0110-giac-2.js |
| boxText | 5953 | 5 | — | 0110-giac-2.js |
| isName | 5958 | 1 | — | 0110-giac-2.js |
| asUnknown | 5961 | 5 | — | 0110-giac-2.js |
| formUnknown | 5969 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5971 | 9 | — | 0110-giac-2.js |
| formVar | 5981 | 5 | — | 0110-giac-2.js |
| formValue | 5986 | 10 | — | 0110-giac-2.js |
| eqNames | 5997 | 4 | — | 0110-giac-2.js |
| countEq | 6001 | 1 | — | 0110-giac-2.js |
| formProblems | 6003 | 36 | — | 0110-giac-2.js |
| formMissing | 6040 | 9 | — | 0110-giac-2.js |
| openForm | 6050 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6173 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6235 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6259 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6309 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6313 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6348 | 7 | — | 0110-giac-2.js |
| showCellPos | 6355 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6360 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6388 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6398 | 1 | — | 0110-giac-2.js |
| buildEquations | 6399 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6433 | 2 | — | 0110-giac-2.js |
| removeEquation | 6435 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6446 | 6 | — | 0110-giac-2.js |
| eqSide | 6453 | 5 | — | 0110-giac-2.js |
| solveExpr | 6458 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6472 | 4 | — | 0110-giac-2.js |
| closeForm | 6476 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6488 | 4 | — | 0110-giac-2.js |
| focusBox | 6495 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6504 | 11 | — | 0110-giac-2.js |
| formEnter | 6518 | 17 | — | 0110-giac-2.js |
| formChanged | 6535 | 68 | — | 0110-giac-2.js |
| revealResult | 6607 | 14 | — | 0110-giac-2.js |
| formInsert | 6622 | 17 | — | 0110-giac-2.js |
| formCalculate | 6639 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6672 | 8 | — | 0110-giac-2.js |
| formRestore | 6680 | 8 | — | 0110-giac-2.js |
| formRemember | 6689 | 19 | — | 0110-giac-2.js |
| keepDraft | 6711 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6716 | 5 | — | 0110-giac-2.js |
| formStep | 6722 | 14 | — | 0110-giac-2.js |
| formClear | 6736 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6747 | 23 | — | 0110-giac-2.js |
| matrixCells | 6771 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6781 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6794 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6811 | 11 | — | 0110-giac-2.js |
| pasteValue | 6824 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6832 | 10 | — | 0110-giac-2.js |
| pastedValues | 6843 | 12 | — | 0110-giac-2.js |
| pasteText | 6857 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6863 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6930 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6939 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6968 | 27 | — | 0110-giac-2.js |
| parseBlock | 6995 | 17 | — | 0110-giac-2.js |
| formPaste | 7012 | 42 | — | 0110-giac-2.js |
| splitTop | 7056 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7067 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7110 | 9 | — | 0110-giac-2.js |
| hasX | 7125 | 1 | — | 0110-giac-2.js |
| r6 | 7126 | 1 | — | 0110-giac-2.js |
| eqVars | 7127 | 4 | — | 0110-giac-2.js |
| formGraphable | 7131 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7151 | 12 | — | 0110-giac-2.js |
| around | 7163 | 1 | — | 0110-giac-2.js |
| pairText | 7164 | 1 | — | 0110-giac-2.js |
| formGraph | 7165 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7249 | 11 | — | 0120-giac-3.js |
| plotSystem | 7261 | 15 | — | 0120-giac-3.js |
| matrixRows | 7287 | 15 | — | 0120-giac-3.js |
| graphRoute | 7302 | 32 | — | 0120-giac-3.js |
| graphOf | 7334 | 23 | — | 0120-giac-3.js |
| graphLabel | 7358 | 2 | — | 0120-giac-3.js |
| plottable | 7365 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7374 | 1 | — | 0120-giac-3.js |
| beforeClose | 7376 | 4 | — | 0120-giac-3.js |
| selectBox | 7382 | 17 | — | 0120-giac-3.js |
| firstPart | 7401 | 1 | — | 0120-giac-3.js |
| referenceParts | 7415 | 1 | — | 0120-giac-3.js |
| referenceText | 7416 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7417 | 1 | — | 0120-giac-3.js |
| lineRefs | 7419 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7420 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7447 | 20 | — | 0120-giac-3.js |
| putAns | 7470 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7481 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7483 | 1 | — | 0120-giac-3.js |
| rowValue | 7514 | 8 | — | 0120-giac-3.js |
| insertText | 7525 | 1 | — | 0120-giac-3.js |
| wrapValue | 7526 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7529 | 7 | — | 0120-giac-3.js |
| roundHowText | 7537 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7543 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7549 | 1 | — | 0120-giac-3.js |
| sureZeros | 7554 | 5 | — | 0120-giac-3.js |
| farFrom | 7560 | 8 | — | 0120-giac-3.js |
| halfUlp | 7569 | 1 | — | 0120-giac-3.js |
| keptValue | 7577 | 7 | — | 0120-giac-3.js |
| applyUnc | 7586 | 1 | — | 0120-giac-3.js |
| settlePM | 7591 | 1 | — | 0120-giac-3.js |
| settleUnc | 7596 | 22 | — | 0120-giac-3.js |
| pmRight | 7635 | 1 | — | 0120-giac-3.js |
| lossKind | 7636 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7651 | 1 | — | 0120-giac-3.js |
| lossFound | 7654 | 18 | — | 0120-giac-3.js |
| settleLoss | 7674 | 34 | — | 0120-giac-3.js |
| lossPreview | 7710 | 6 | — | 0120-giac-3.js |
| decParts | 7718 | 1 | — | 0120-giac-3.js |
| sigDigits | 7720 | 1 | — | 0120-giac-3.js |
| roundSig | 7722 | 1 | — | 0120-giac-3.js |
| decAgree | 7724 | 1 | — | 0120-giac-3.js |
| curPrecision | 7726 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7730 | 1 | — | 0120-giac-3.js |
| ansBack | 7746 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7764 | 1 | — | 0120-giac-3.js |
| bigGet | 7770 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7773 | 1 | — | 0120-giac-3.js |
| bigTried | 7774 | 1 | — | 0120-giac-3.js |
| hpGet | 7775 | 1 | — | 0120-giac-3.js |
| selUnc | 7779 | 5 | — | 0120-giac-3.js |
| lineUsable | 7785 | 1 | — | 0120-giac-3.js |
| refApprox | 7787 | 6 | — | 0120-giac-3.js |
| refineRefs | 7797 | 36 | — | 0120-giac-3.js |
| askExact | 7839 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7847 | 10 | — | 0120-giac-3.js |
| knowSure | 7859 | 26 | — | 0120-giac-3.js |
| sureRefs | 7886 | 1 | — | 0120-giac-3.js |
| lineAgain | 7892 | 1 | — | 0120-giac-3.js |
| ungrouped | 7893 | 1 | — | 0120-giac-3.js |
| bigExact | 7894 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7935 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7947 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7953 | 4 | — | 0120-giac-3.js |
| insertResult | 7958 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7996 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8005 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8007 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8013 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8014 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8022 | 1 | — | 0120-giac-3.js |
| renderHistory | 8030 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8069 | 4 | — | 0120-giac-3.js |
| drawOlder | 8073 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8088 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8092 | 12 | — | 0120-giac-3.js |
| historyItem | 8105 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8168 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8194 | 16 | — | 0120-giac-3.js |
| oneItems | 8216 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8217 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8218 | 11 | — | 0120-giac-3.js |
| oneLines | 8229 | 14 | — | 0120-giac-3.js |
| edgeFade | 8245 | 6 | — | 0120-giac-3.js |
| fadeSel | 8255 | 1 | — | 0120-giac-3.js |
| fadesIn | 8256 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8269 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8278 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8304 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8355 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8356 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8364 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8398 | 93 | — | 0120-giac-3.js |
| functionOfX | 8494 | 8 | — | 0120-giac-3.js |
| outerParens | 8503 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8522 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8581 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8591 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8601 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8614 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8618 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8630 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8632 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8645 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8648 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8668 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8674 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8675 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8682 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8712 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8713 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8717 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8735 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8853 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8900 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9086 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9148 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9180 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9201 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10315 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10329 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10332 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10338 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10339 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10356 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10360 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10361 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10373 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10383 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10445 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10485 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10614 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10656 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10663 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10664 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10676 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10677 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10678 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10679 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10685 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10711 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10719 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10785 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10827 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10836 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10845 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10854 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10864 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10878 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10894 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10899 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10911 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10912 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10914 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10917 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10923 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10935 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10936 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10938 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10945 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10963 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10974 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10979 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10993 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11008 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11022 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11023 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11025 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11068 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11086 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11094 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11115 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11116 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11128 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11141 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11175 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11189 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11342 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11351 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11369 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11378 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11399 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11405 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11426 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11432 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11442 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11457 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11489 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11494 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11533 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11562 | 17 | — | 0150-a-line-of-the.js |
| panel | 11581 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11626 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11695 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11703 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11724 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11729 | 14 | — | 0160-examples.js |
| runStarter | 11743 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11753 | 1 | — | 0160-examples.js |
| useExample | 11895 | 5 | — | 0160-examples.js |
| openExamples | 11900 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11934 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11969 | 7 | — | 0170-catalogs.js |
| catName | 12013 | 1 | — | 0170-catalogs.js |
| openCatalog | 12132 | 73 | — | 0170-catalogs.js |
| catalogRow | 12205 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12239 | 11 | — | 0170-catalogs.js |
| useItem | 12250 | 5 | — | 0170-catalogs.js |
| unitText | 12292 | 5 | — | 0170-catalogs.js |
| loadSugData | 12297 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12304 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12332 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12348 | 15 | — | 0170-catalogs.js |
| unitsIn | 12365 | 14 | — | 0170-catalogs.js |
| unitNote | 12379 | 1 | — | 0170-catalogs.js |
| conversionChips | 12414 | 13 | — | 0170-catalogs.js |
| nameChips | 12429 | 40 | — | 0170-catalogs.js |
| unitCategory | 12470 | 4 | — | 0170-catalogs.js |
| showSuggest | 12474 | 11 | — | 0170-catalogs.js |
| applySuggest | 12486 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12507 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12549 | 62 | — | 0170-catalogs.js |
| argContext | 12616 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12634 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12670 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12698 | 1 | — | 0180-plot.js |
| topParts | 12700 | 12 | — | 0180-plot.js |
| topEquals | 12713 | 9 | — | 0180-plot.js |
| lineItems | 12725 | 28 | — | 0180-plot.js |
| equal2dKey | 12757 | 1 | — | 0180-plot.js |
| equal2dFor | 12758 | 9 | — | 0180-plot.js |
| plotItems | 12767 | 7 | — | 0180-plot.js |
| itemDefines | 12777 | 1 | — | 0180-plot.js |
| boxKind | 12792 | 1 | — | 0180-plot.js |
| tRange | 12794 | 1 | — | 0180-plot.js |
| sampleCurve | 12796 | 27 | — | 0180-plot.js |
| marchCells | 12825 | 48 | — | 0180-plot.js |
| gridAxis | 12873 | 1 | — | 0180-plot.js |
| computeImplicit | 12875 | 50 | — | 0180-plot.js |
| implicitWindow | 12926 | 8 | — | 0180-plot.js |
| shownExpr | 12937 | 1 | — | 0180-plot.js |
| setItems | 12938 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12978 | 1 | — | 0190-sliders.js |
| sliderLetters | 12980 | 10 | — | 0190-sliders.js |
| withSliders | 12991 | 7 | — | 0190-sliders.js |
| sliderOf | 13001 | 9 | — | 0190-sliders.js |
| sliderSet | 13010 | 5 | — | 0190-sliders.js |
| sliderValues | 13015 | 5 | — | 0190-sliders.js |
| sliderShown | 13020 | 1 | — | 0190-sliders.js |
| sliderBox | 13023 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13151 | 22 | — | 0190-sliders.js |
| sliderGif | 13175 | 39 | — | 0190-sliders.js |
| frameWithBand | 13215 | 12 | — | 0190-sliders.js |
| closedCurve | 13229 | 6 | — | 0190-sliders.js |
| selfCrossings | 13241 | 35 | — | 0190-sliders.js |
| crossesItself | 13276 | 38 | — | 0190-sliders.js |
| overlapShare | 13317 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13353 | 1 | — | 0190-sliders.js |
| curveValue | 13354 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13370 | 23 | — | 0190-sliders.js |
| computeCurves | 13393 | 12 | — | 0190-sliders.js |
| curvesBox | 13406 | 8 | — | 0190-sliders.js |
| drawCurves | 13414 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13434 | 10 | — | 0190-sliders.js |
| openPlot | 13444 | 207 | — | 0190-sliders.js |
| openPlotWith | 13659 | 30 | — | 0190-sliders.js |
| askEngine | 13694 | 4 | — | 0190-sliders.js |
| askNumber | 13703 | 4 | — | 0190-sliders.js |
| askText | 13709 | 1 | — | 0190-sliders.js |
| withoutC | 13713 | 8 | — | 0190-sliders.js |
| applyPending | 13722 | 45 | — | 0190-sliders.js |
| compute | 13767 | 98 | — | 0190-sliders.js |
| autoView | 13865 | 50 | — | 0190-sliders.js |
| ctlRoom | 13916 | 4 | — | 0190-sliders.js |
| withoutRoom | 13921 | 5 | — | 0190-sliders.js |
| gifRoom | 13927 | 5 | — | 0190-sliders.js |
| niceStep | 13932 | 6 | — | 0190-sliders.js |
| engineNum | 13939 | 3 | — | 0190-sliders.js |
| fmt | 13943 | 7 | — | 0190-sliders.js |
| gridValues | 13952 | 8 | — | 0190-sliders.js |
| viewOk | 13961 | 4 | — | 0190-sliders.js |
| draw | 13965 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14076 | 27 | — | 0190-sliders.js |
| shortValue | 14105 | 10 | — | 0190-sliders.js |
| zoom | 14115 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14146 | 134 | — | 0190-sliders.js |
| showPoint | 14280 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14306 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14354 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14355 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14360 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14376 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14380 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14381 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14396 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14425 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14435 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14456 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14508 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14512 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14513 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14515 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14519 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14530 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14541 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14551 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14577 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14593 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14614 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14621 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14628 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14647 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14665 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14667 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14680 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14707 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14709 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14714 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14727 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14735 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14737 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14757 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14780 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14786 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14793 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14812 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14843 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14855 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14868 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14870 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14875 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14881 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14882 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14884 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14885 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14892 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14903 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14931 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14999 | 62 | — | 0230-area.js |
| syncAreaBox | 15062 | 8 | — | 0230-area.js |
| setAreaOpen | 15072 | 11 | — | 0230-area.js |
| revToggled | 15085 | 11 | — | 0230-area.js |
| revFailed | 15104 | 6 | — | 0230-area.js |
| revLit | 15110 | 1 | — | 0230-area.js |
| revTo3d | 15111 | 25 | — | 0230-area.js |
| revHint | 15138 | 13 | — | 0230-area.js |
| revReady | 15153 | 7 | — | 0230-area.js |
| buildShapes | 15164 | 27 | — | 0230-area.js |
| buildShapes2d | 15191 | 1 | — | 0230-area.js |
| drawShape2d | 15194 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15206 | 23 | — | 0230-area.js |
| areaG | 15229 | 1 | — | 0230-area.js |
| areaTyped | 15233 | 1 | — | 0230-area.js |
| areaPairChanged | 15234 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15306 | 16 | — | 0230-area.js |
| findCrossings | 15326 | 35 | — | 0230-area.js |
| crossingsOver | 15364 | 12 | — | 0230-area.js |
| niceNumber | 15378 | 14 | — | 0230-area.js |
| short | 15392 | 1 | — | 0230-area.js |
| numberPart | 15394 | 4 | — | 0230-area.js |
| splitRoots | 15399 | 8 | — | 0230-area.js |
| computeArea | 15410 | 11 | — | 0230-area.js |
| areaNotDrawn | 15422 | 10 | — | 0230-area.js |
| areaKey | 15433 | 4 | — | 0230-area.js |
| showAreaMode | 15437 | 7 | — | 0230-area.js |
| setAreaMode | 15444 | 11 | — | 0230-area.js |
| revealArea | 15456 | 9 | — | 0230-area.js |
| computeAreaOnly | 15466 | 75 | — | 0230-area.js |
| seriesY | 15543 | 11 | — | 0230-area.js |
| drawArea | 15554 | 88 | — | 0230-area.js |
| fmtK | 15643 | 5 | — | 0230-area.js |
| revState | 15649 | 4 | — | 0230-area.js |
| revUndoable | 15653 | 12 | — | 0230-area.js |
| revRestore | 15665 | 7 | — | 0230-area.js |
| revOpen | 15673 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15692 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15693 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15695 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15700 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15712 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15715 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15730 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15764 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15771 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15779 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15800 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15810 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15814 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15869 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15871 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16009 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16036 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16118 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16262 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16294 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16307 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16323 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16324 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16326 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16338 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16351 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16358 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16362 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16373 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16579 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16596 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16761 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16779 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16782 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16806 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16826 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16833 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16858 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16871 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16937 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17050 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17085 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17098 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17128 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17150 | 1 | — | 0260-volume.js |
| shapeTo3d | 17152 | 7 | — | 0260-volume.js |
| buildVolume3d | 17159 | 143 | — | 0260-volume.js |
| volumeAuto | 17304 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17316 | 6 | — | 0260-volume.js |
| drawSphere | 17324 | 26 | — | 0260-volume.js |
| clearVolume | 17351 | 8 | — | 0260-volume.js |
| setVolumeShade | 17361 | 15 | — | 0260-volume.js |
| solidNow | 17384 | 7 | — | 0260-volume.js |
| showSolidValues | 17391 | 17 | — | 0260-volume.js |
| solidRefresh | 17409 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17414 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17421 | 30 | — | 0260-volume.js |
| volumeSetup | 17452 | 10 | — | 0260-volume.js |
| realRegion | 17472 | 10 | — | 0260-volume.js |
| findRealRegion | 17482 | 58 | — | 0260-volume.js |
| signChanges | 17541 | 9 | — | 0260-volume.js |
| polar | 17550 | 1 | — | 0260-volume.js |
| regionExpr | 17553 | 6 | — | 0260-volume.js |
| regionNumeric | 17561 | 10 | — | 0260-volume.js |
| regionDigits | 17572 | 1 | — | 0260-volume.js |
| regionExact | 17578 | 1 | — | 0260-volume.js |
| regionIntegral | 17581 | 9 | — | 0260-volume.js |
| aboutValue | 17591 | 1 | — | 0260-volume.js |
| computeVolume | 17594 | 32 | — | 0260-volume.js |
| encOffer | 17629 | 9 | — | 0260-volume.js |
| computeSurface | 17640 | 64 | — | 0260-volume.js |
| encD | 17727 | 1 | — | 0260-volume.js |
| encGrid | 17729 | 5 | — | 0260-volume.js |
| encParts | 17735 | 22 | — | 0260-volume.js |
| encEdge | 17759 | 14 | — | 0260-volume.js |
| nearSimples | 17774 | 12 | — | 0260-volume.js |
| nearSimple | 17786 | 1 | — | 0260-volume.js |
| shiftSq | 17788 | 1 | — | 0260-volume.js |
| encValues | 17790 | 1 | — | 0260-volume.js |
| encRound | 17792 | 39 | — | 0260-volume.js |
| encRect | 17833 | 33 | — | 0260-volume.js |
| encSum | 17868 | 28 | — | 0260-volume.js |
| encNumeric | 17898 | 6 | — | 0260-volume.js |
| encText | 17905 | 12 | — | 0260-volume.js |
| encExpr | 17919 | 13 | — | 0260-volume.js |
| encIntegral | 17934 | 20 | — | 0260-volume.js |
| encRegion | 17957 | 34 | — | 0260-volume.js |
| computeEnclosed | 17992 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18082 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18083 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18096 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18108 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18129 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18131 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18231 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18304 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18321 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18321 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18323 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18330 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18345 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18353 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18359 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18393 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18403 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18415 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18499 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18505 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18514 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18586 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18588 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18597 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18622 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18653 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18719 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18739 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18752 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18763 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18764 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18770 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18820 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18821 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18827 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18851 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18860 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18891 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18898 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18901 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18908 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18926 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18930 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18954 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18961 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18966 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18967 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19151 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19164 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19214 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19222 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19238 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19272 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19290 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19291 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19298 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19304 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19316 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19321 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19336 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19355 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19376 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19426 | 10 | — | 0290-3d-plot-1.js |
| labText | 19437 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19440 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19441 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19452 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19467 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19472 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19491 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19506 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19535 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19537 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19539 | 1 | — | 0290-3d-plot-1.js |
| digits | 19541 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19551 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19555 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19562 | 29 | — | 0290-3d-plot-1.js |
| digText | 19592 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19601 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19603 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19605 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19609 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19621 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19701 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19710 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19726 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19733 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19906 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19933 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19962 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19983 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19995 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20008 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20021 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20079 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20082 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20111 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20189 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20220 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20261 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20306 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20313 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20319 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20328 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20333 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20339 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20340 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20341 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20345 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20346 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20347 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20355 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20407 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20431 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20488 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20518 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20549 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20573 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20580 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20635 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20642 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20853 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20872 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20915 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20918 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20919 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20921 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20925 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20931 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21046 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21095 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21115 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21250 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21263 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21320 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21441 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21606 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21649 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21849 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21870 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21872 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21883 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21902 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21933 | 1 | — | 0310-3d-plot-3.js |
| pp | 21935 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21938 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21945 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21955 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21962 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22000 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22040 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22048 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22055 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22085 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22087 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22094 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22111 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22125 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22200 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22315 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22385 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22414 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22467 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22492 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22551 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22563 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22815 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22819 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23602 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23615 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23636 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23667 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23887 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23888 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23890 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23899 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23900 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23902 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23905 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23906 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23912 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23923 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23924 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23937 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23970 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23984 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24004 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24027 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24051 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24072 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24087 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24107 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24133 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24143 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24167 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24180 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24206 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24743 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24749 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24751 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24770 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24828 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24832 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24838 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24846 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24858 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25062 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25065 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25068 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25069 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25070 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25096 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25103 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25115 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25124 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25144 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25167 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25173 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25177 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25196 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25234 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25278 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25312 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25314 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25315 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25321 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25323 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25335 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25348 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25360 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25371 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25390 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25403 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25425 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25432 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25444 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25449 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25494 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25522 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25537 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25574 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25642 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25862 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25887 | 14 | — | 0380-user-definitions.js |
| noteNames | 25902 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25918 | 27 | — | 0380-user-definitions.js |
| renameDef | 25949 | 9 | — | 0380-user-definitions.js |
| defsNow | 25959 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25965 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25981 | 1 | — | 0380-user-definitions.js |
| openDefs | 25982 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26126 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26134 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26153 | 9 | — | 0390-exchange-rates.js |
| openRates | 26162 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26196 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26206 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26207 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26216 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26227 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26237 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26281 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26302 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26314 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26327 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26340 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26341 | 28 | — | 0400-history-search-selection.js |
| selKey | 26374 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26375 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26399 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26424 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26432 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26461 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26469 | 12 | — | 0400-history-search-selection.js |
| selMore | 26481 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26554 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26559 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26571 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26572 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26588 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26597 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26622 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26647 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26661 | 7 | — | 0410-memory-keys.js |
| showMemory | 26668 | 9 | — | 0410-memory-keys.js |
| memOp | 26683 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26700 | 3 | — | 0410-memory-keys.js |
| memAdd | 26703 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26754 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26771 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26781 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26787 | 5 | — | 0420-what-is-new.js |
| closeNews | 26794 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26795 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26840 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26863 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26864 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26867 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26878 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26880 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26909 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26919 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26924 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26933 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26983 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26985 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27001 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27010 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27019 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27037 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27059 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27077 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27086 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27103 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27106 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27112 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27121 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27131 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27142 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27166 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27187 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27188 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27202 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27208 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27214 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27229 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27333 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27340 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27368 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27374 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27383 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27390 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27398 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27400 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27406 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27411 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27416 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27417 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27418 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27427 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27432 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27443 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27450 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27474 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27477 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27494 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27525 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27532 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27535 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27538 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27542 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27553 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27572 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27791 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27809 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27811 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27819 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27822 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27831 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27838 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27845 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27873 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27874 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27878 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27890 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27904 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27966 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27999 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28087 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28100 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28133 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28197 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28199 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28237 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28268 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28286 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28290 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28349 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28359 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28369 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28467 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28541 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28590 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28664 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28704 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28710 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28768 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28775 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28777 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28797 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28798 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28799 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28801 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28804 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28805 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28851 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28866 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28870 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28876 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28882 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28928 | 1 | — | 0450-conversion.js |
| fuelFrom | 28929 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28932 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28951 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28953 | 5 | — | 0460-statistics-1.js |
| statNum | 28959 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28974 | 5 | — | 0460-statistics-1.js |
| statVal | 28983 | 4 | — | 0460-statistics-1.js |
| statPlain | 28995 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29006 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29018 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29030 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29043 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29050 | 4 | — | 0460-statistics-1.js |
| statMedian | 29060 | 1 | — | 0460-statistics-1.js |
| statSum | 29064 | 5 | — | 0460-statistics-1.js |
| statOne | 29070 | 17 | — | 0460-statistics-1.js |
| allSame | 29090 | 1 | — | 0460-statistics-1.js |
| statLine | 29093 | 17 | — | 0460-statistics-1.js |
| statR2 | 29112 | 10 | — | 0460-statistics-1.js |
| statModels | 29123 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29242 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29252 | 14 | — | 0460-statistics-1.js |
| slipKey | 29294 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29296 | 155 | — | 0460-statistics-1.js |
| importDecode | 29466 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29483 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29504 | 7 | — | 0460-statistics-1.js |
| importParse | 29512 | 33 | — | 0460-statistics-1.js |
| importFailText | 29545 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29556 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29571 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29646 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29670 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29676 | 2 | — | 0460-statistics-1.js |
| noteWord | 29680 | 1 | — | 0460-statistics-1.js |
| noteUses | 29682 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29696 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30367 | 9 | — | 0460-statistics-1.js |
| DISTS | 30377 | 7 | — | 0460-statistics-1.js |
| distCheck | 30386 | 7 | — | 0460-statistics-1.js |
| distPdf | 30394 | 14 | — | 0460-statistics-1.js |
| distMoments | 30429 | 7 | — | 0470-statistics-2.js |
| distRange | 30436 | 8 | — | 0470-statistics-2.js |
| distExpr | 30450 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30467 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30510 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30538 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30554 | 8 | — | 0470-statistics-2.js |
| tickNum | 30562 | 1 | — | 0470-statistics-2.js |
| binStep | 30566 | 10 | — | 0470-statistics-2.js |
| statPoly | 30577 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30598 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30600 | 1 | — | 0470-statistics-2.js |
| statsNow | 30606 | 1 | — | 0470-statistics-2.js |
| statsWith | 30613 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30625 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30648 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30662 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31400 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31787 | 1 | — | 0480-tools-1.js |
| toolMatches | 31788 | 6 | — | 0480-tools-1.js |
| toolTexts | 31799 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31812 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31821 | 4 | — | 0480-tools-1.js |
| toolMoment | 31830 | 1 | — | 0480-tools-1.js |
| toolCopy | 31831 | 1 | — | 0480-tools-1.js |
| toolKeep | 31832 | 1 | — | 0480-tools-1.js |
| toolMemo | 31834 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31835 | 1 | — | 0480-tools-1.js |
| itApi | 31836 | 8 | — | 0480-tools-1.js |
| loadCAD | 31845 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31851 | 4 | — | 0480-tools-1.js |
| cadApi | 31855 | 12 | — | 0480-tools-1.js |
| openCAD | 31867 | 4 | — | 0480-tools-1.js |
| pickCad | 31873 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31898 | 8 | — | 0480-tools-1.js |
| cadArrived | 31906 | 26 | — | 0480-tools-1.js |
| loadAR | 31933 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31936 | 4 | — | 0480-tools-1.js |
| arApi | 31942 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31949 | 3 | — | 0480-tools-1.js |
| loadTech | 31955 | 4 | — | 0480-tools-1.js |
| jsonOf | 31959 | 1 | — | 0480-tools-1.js |
| techApi | 31960 | 23 | — | 0480-tools-1.js |
| openTech | 31983 | 3 | — | 0480-tools-1.js |
| addToolLine | 31988 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32002 | 1 | — | 0480-tools-1.js |
| itKindOf | 32007 | 15 | — | 0480-tools-1.js |
| itWork | 32022 | 4 | — | 0480-tools-1.js |
| itPreview | 32027 | 8 | — | 0480-tools-1.js |
| itCommit | 32036 | 8 | — | 0480-tools-1.js |
| updateItBand | 32047 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32063 | 3 | — | 0480-tools-1.js |
| useTool | 32066 | 11 | — | 0480-tools-1.js |
| toolRow | 32077 | 5 | — | 0480-tools-1.js |
| openTools | 32082 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32148 | 2 | — | 0480-tools-1.js |
| PV | 32151 | 23 | — | 0480-tools-1.js |
| PHYS | 32176 | 144 | — | 0480-tools-1.js |
| sigDigits | 32321 | 8 | — | 0480-tools-1.js |
| sigRound | 32331 | 13 | — | 0480-tools-1.js |
| unitShow | 32345 | 1 | — | 0480-tools-1.js |
| supNum | 32346 | 1 | — | 0480-tools-1.js |
| unitDim | 32349 | 8 | — | 0480-tools-1.js |
| physValue | 32359 | 15 | — | 0480-tools-1.js |
| physParse | 32375 | 6 | — | 0480-tools-1.js |
| physSolve | 32382 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32423 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32624 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32625 | 1 | — | 0480-tools-1.js |
| prRng | 32628 | 5 | — | 0480-tools-1.js |
| prGcd | 32633 | 1 | — | 0480-tools-1.js |
| prQ | 32634 | 1 | — | 0480-tools-1.js |
| prQtext | 32635 | 1 | — | 0480-tools-1.js |
| prPoly | 32638 | 9 | — | 0480-tools-1.js |
| prMake | 32648 | 75 | — | 0480-tools-1.js |
| prSteps | 32724 | 1 | — | 0480-tools-1.js |
| prAsk | 32725 | 6 | — | 0480-tools-1.js |
| prAnswer | 32732 | 8 | — | 0480-tools-1.js |
| prParts | 32741 | 7 | — | 0480-tools-1.js |
| prJudge | 32749 | 23 | — | 0480-tools-1.js |
| prHint | 32773 | 11 | — | 0480-tools-1.js |
| prRedo | 32784 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32785 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32786 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32790 | 2 | — | 0480-tools-1.js |
| prIsIT | 32792 | 1 | — | 0480-tools-1.js |
| prSub | 32793 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32794 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32795 | 76 | — | 0480-tools-1.js |
| prAskIT | 32871 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32897 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32909 | 18 | — | 0480-tools-1.js |
| prHintIT | 32928 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32956 | 32 | — | 0480-tools-1.js |
| itGoName | 33104 | 6 | — | 0490-tools-2.js |
| itGo | 33110 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33115 | 23 | — | 0490-tools-2.js |
| openITIndex | 33138 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33152 | 13 | — | 0490-tools-2.js |
| prPrint | 33165 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33175 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33285 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33369 | 1 | — | 0490-tools-2.js |
| cardOf | 33378 | 1 | — | 0490-tools-2.js |
| levelName | 33379 | 1 | — | 0490-tools-2.js |
| openLearn | 33380 | 30 | — | 0490-tools-2.js |
| cardGraph | 33411 | 34 | — | 0490-tools-2.js |
| cardExample | 33449 | 18 | — | 0490-tools-2.js |
| cardSection | 33467 | 1 | — | 0490-tools-2.js |
| symLearned | 33484 | 1 | — | 0490-tools-2.js |
| symDictInto | 33485 | 26 | — | 0490-tools-2.js |
| symExample | 33515 | 7 | — | 0490-tools-2.js |
| symSlider | 33523 | 25 | — | 0490-tools-2.js |
| openSymCard | 33549 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33576 | 33 | — | 0490-tools-2.js |
| openCard | 33610 | 34 | — | 0490-tools-2.js |
| autoArgs | 33645 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33655 | 27 | — | 0490-tools-2.js |
| keyWhere | 33686 | 8 | — | 0490-tools-2.js |
| howShown | 33694 | 1 | — | 0490-tools-2.js |
| howGo | 33695 | 1 | — | 0490-tools-2.js |
| howRow | 33696 | 9 | — | 0490-tools-2.js |
| cardForLine | 33706 | 24 | — | 0490-tools-2.js |
| cardKeys | 33731 | 1 | — | 0490-tools-2.js |
| cardHow | 33736 | 7 | — | 0490-tools-2.js |
| lsE | 33744 | 1 | — | 0490-tools-2.js |
| lsS | 33745 | 1 | — | 0490-tools-2.js |
| ownText | 33747 | 1 | — | 0490-tools-2.js |
| lessonFill | 33758 | 10 | — | 0490-tools-2.js |
| prHow | 33770 | 1 | — | 0490-tools-2.js |
| unitSheet | 33773 | 10 | — | 0490-tools-2.js |
| newestLine | 33786 | 1 | — | 0490-tools-2.js |
| openToolId | 33787 | 1 | — | 0490-tools-2.js |
| open3dTry | 33788 | 7 | — | 0490-tools-2.js |
| needLine | 33795 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33796 | 36 | — | 0490-tools-2.js |
| openAppCard | 33832 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33851 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33856 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33864 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33876 | 8 | — | 0500-lists.js |
| openLists | 33884 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33894 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33961 | 2 | — | 0510-result-actions.js |
| copyActs | 33963 | 1 | — | 0510-result-actions.js |
| valueSheet | 33964 | 6 | — | 0510-result-actions.js |
| resultSheet | 33978 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33991 | 7 | — | 0510-result-actions.js |
| keepResult | 34005 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34178 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34383 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34420 | 11 | — | 0520-settings.js |
| fitBar | 34437 | 8 | — | 0520-settings.js |
| fitEntry | 34455 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34471 | 10 | — | 0520-settings.js |
| precisionSheet | 34482 | 14 | — | 0520-settings.js |
| cycle | 34496 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34522 | 5 | — | 0530-about.js |
| shareApp | 34528 | 6 | — | 0530-about.js |
| sendFeedback | 34536 | 9 | — | 0530-about.js |
| openAbout | 34545 | 51 | — | 0530-about.js |
| loadLicenses | 34597 | 10 | — | 0530-about.js |
| openLicenses | 34607 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34637 | 1 | — | 0540-pro.js |
| proPrompt | 34643 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34680 | 5 | — | 0540-pro.js |
| openTerms | 34688 | 1 | — | 0540-pro.js |
| cautionLine | 34694 | 4 | — | 0540-pro.js |
| joinSentences | 34699 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34704 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34716 | 1 | — | 0540-pro.js |
| PRO_LINE | 34718 | 24 | — | 0540-pro.js |
| PRO_INFO | 34743 | 32 | — | 0540-pro.js |
| proFeatures | 34779 | 7 | — | 0540-pro.js |
| proIco | 34809 | 6 | — | 0540-pro.js |
| freeFeatures | 34816 | 6 | — | 0540-pro.js |
| openPro | 34822 | 7 | — | 0540-pro.js |
| proStrip | 34833 | 18 | — | 0540-pro.js |
| fillPro | 34851 | 78 | — | 0540-pro.js |
| buyPro | 34929 | 4 | — | 0540-pro.js |
| restorePro | 34933 | 5 | — | 0540-pro.js |
| proChanged | 34939 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34955 | 30 | — | 0550-export.js |
| plainNumber | 34990 | 4 | — | 0550-export.js |
| clearHistImport | 35002 | 4 | histImport | 0550-export.js |
| importHistory | 35006 | 6 | histImport | 0550-export.js |
| csvContext | 35027 | 6 | — | 0550-export.js |
| readContext | 35033 | 13 | — | 0550-export.js |
| mapSnapshot | 35046 | 1 | — | 0550-export.js |
| fitFormOk | 35051 | 1 | — | 0550-export.js |
| histArith | 35057 | 28 | — | 0550-export.js |
| histValueOk | 35085 | 1 | — | 0550-export.js |
| histDec | 35093 | 1 | — | 0550-export.js |
| histKindCell | 35101 | 1 | — | 0550-export.js |
| histValueCell | 35108 | 1 | — | 0550-export.js |
| histSolFits | 35111 | 9 | — | 0550-export.js |
| histValueFits | 35123 | 21 | — | 0550-export.js |
| histToolFromFile | 35148 | 15 | — | 0550-export.js |
| histKeyExpr | 35164 | 1 | — | 0550-export.js |
| histFromComma | 35166 | 7 | — | 0550-export.js |
| histFromFile | 35177 | 6 | — | 0550-export.js |
| histExprFromFile | 35186 | 4 | — | 0550-export.js |
| histMinute | 35192 | 1 | — | 0550-export.js |
| histFileSame | 35205 | 23 | — | 0550-export.js |
| histAnswerKey | 35231 | 6 | — | 0550-export.js |
| histSameLine | 35240 | 2 | — | 0550-export.js |
| renumberRead | 35246 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35261 | 6 | — | 0550-export.js |
| parseHistoryFile | 35268 | 91 | — | 0550-export.js |
| histCsvKey | 35384 | 1 | — | 0550-export.js |
| readHistoryFile | 35393 | 85 | histPinned | 0550-export.js |
| historyFileText | 35482 | 1 | — | 0550-export.js |
| exportHistory | 35485 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35516 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35521 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35529 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35539 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35545 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35554 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35572 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35602 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35625 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35632 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35667 | 7 | — | 0570-back-pause.js |
| resetKeys | 35678 | 5 | — | 0570-back-pause.js |
| resetSheet | 35683 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35708 | 12 | — | 0570-back-pause.js |
| undoReady | 35722 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35726 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35728 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35731 | 7 | — | 0570-back-pause.js |
| resetAll | 35738 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35768 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35777 | 23 | — | 0570-back-pause.js |
| defsOf | 35800 | 1 | — | 0570-back-pause.js |
| namesGone | 35802 | 10 | — | 0570-back-pause.js |
| putBackLater | 35815 | 7 | — | 0570-back-pause.js |
| lostSheet | 35824 | 10 | — | 0570-back-pause.js |
| resetUndo | 35834 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35895 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35904 | 4 | — | 0570-back-pause.js |
| plainObj | 35908 | 1 | — | 0570-back-pause.js |
| keptInner | 35910 | 1 | — | 0570-back-pause.js |
| nameOk | 35912 | 1 | — | 0570-back-pause.js |
| textOk | 35913 | 1 | — | 0570-back-pause.js |
| defVarOk | 35914 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35915 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35918 | 2 | — | 0570-back-pause.js |
| backupValue | 35921 | 57 | — | 0570-back-pause.js |
| backupCheck | 35981 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36030 | 4 | — | 0570-back-pause.js |
| utf8Size | 36055 | 10 | — | 0570-back-pause.js |
| megabytes | 36065 | 1 | — | 0570-back-pause.js |
| groupedInt | 36066 | 1 | — | 0570-back-pause.js |
| backupOver | 36068 | 35 | — | 0570-back-pause.js |
| backupData | 36104 | 24 | — | 0570-back-pause.js |
| backupExport | 36128 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36165 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36179 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36197 | 13 | — | 0570-back-pause.js |
| backupArrived | 36211 | 7 | — | 0570-back-pause.js |
| backupSheet | 36219 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36249 | 1 | — | 0570-back-pause.js |
| defineEach | 36251 | 12 | — | 0570-back-pause.js |
| backupApply | 36263 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36314 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36315 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36348 | 3 | — | 0580-boot.js |
| activeSkin | 36351 | 1 | — | 0580-boot.js |
| skinFace | 36353 | 6 | — | 0580-boot.js |
| openSettingAt | 36360 | 8 | — | 0580-boot.js |
| openThemes | 36369 | 5 | — | 0580-boot.js |
| closeSkinTip | 36379 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36380 | 21 | skinTip | 0580-boot.js |
| tellBars | 36404 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36414 | 7 | — | 0580-boot.js |
| addKeyHint | 36422 | 4 | — | 0580-boot.js |
| syncKeyHints | 36426 | 6 | — | 0580-boot.js |
| fitKeyHints | 36434 | 13 | — | 0580-boot.js |
| applyTheme | 36448 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36479 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36503 | 20 | — | 0580-boot.js |
| chooseLanguage | 36526 | 5 | — | 0580-boot.js |
| langAutoLabel | 36532 | 5 | — | 0580-boot.js |
| langAutoNote | 36537 | 1 | — | 0580-boot.js |
| setLanguage | 36538 | 25 | — | 0580-boot.js |
| boot | 36587 | 28 | — | 0580-boot.js |
| startupMark | 36620 | 8 | — | 0580-boot.js |
| startEngine | 36628 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
