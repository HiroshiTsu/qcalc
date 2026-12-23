# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,704、ページの関数の一番上の関数 1,613、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22826 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30682 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29716 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24213 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5195 | 256 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22570 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25649 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27572 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13451 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34197 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16380 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24865 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21656 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32442 | 193 | tools | 0480-tools-1.js |
| openWhole | 8907 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18974 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31420 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20649 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19740 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16603 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21448 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29316 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11196 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32196 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17166 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25989 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16125 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15878 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14153 | 134 | sliders (1.15.0) | 0190-sliders.js |
| casTry | 4686 | 133 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11357 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1714 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2706 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27806 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1581 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10637 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1721 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2211 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2447 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26159 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8036 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2671 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26287 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29589 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1718 | 46 | 2 | keepLine, releaseKept |
| histSel | 1696 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1723 | 7 | 2 | liveCell, liveCellOff |
| page | 2005 | 7 | 2 | setPage, settingsChanged |
| sugData | 12273 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1698 | 5 | 2 | memAdd, memOp |
| backupTip | 36332 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1696 | 4 | 2 | closeNews, showNews |
| fromBand | 1724 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 5166 | 3 | 2 | commit, commitWork |
| stopping | 5166 | 3 | 2 | commit, commitWork |
| skinTip | 36397 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1696 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1723 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1794 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1722 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5166 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11730 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12273 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35018 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 45 | 1 | applyNumFmt |
| commaMode | 895 | 35 | 1 | applyNumFmt |
| engineReady | 3266 | 11 | 1 | startEngine |
| ansNos | 1598 | 9 | 1 | setAnsNos |
| PRO | 1147 | 6 | 1 | proChanged |
| keysFolded | 2255 | 6 | 1 | foldKeys |
| dualKeys | 2211 | 5 | 1 | applyDualKeys |
| histTouching | 1737 | 4 | 1 | histTouchEnd |
| rpnKeys | 2164 | 4 | 1 | buildKeypad |
| digitsSeen | 27016 | 4 | 1 | digitsMark |
| histReveal | 1727 | 3 | 1 | revealHistLine |
| pinch | 1854 | 3 | 1 | bindPinch |
| engineName | 34531 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1722 | 2 | 1 | showPreview |
| progEl | 2383 | 2 | 1 | progBand |
| previewTimer | 3266 | 2 | 1 | exprChanged |
| busyTimer | 5166 | 2 | 1 | commitWork |
| flashTimer | 5472 | 2 | 1 | flashRecorded |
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
| exactCame | 5192 | 3 | — | 0100-giac-1.js |
| commitWork | 5195 | 256 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5466 | 1 | — | 0100-giac-1.js |
| keptStale | 5467 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5469 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5473 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5480 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5524 | 19 | — | 0100-giac-1.js |
| releaseKept | 5545 | 31 | kept | 0100-giac-1.js |
| keptCut | 5582 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5630 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5654 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5664 | 16 | — | 0100-giac-1.js |
| definitionMade | 5680 | 24 | — | 0100-giac-1.js |
| setInput | 5704 | 11 | — | 0100-giac-1.js |
| hasAns | 5721 | 1 | — | 0110-giac-2.js |
| ansResolved | 5722 | 14 | — | 0110-giac-2.js |
| ansAgain | 5741 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5765 | 7 | — | 0110-giac-2.js |
| announce | 5797 | 7 | — | 0110-giac-2.js |
| formBoxes | 5830 | 1 | — | 0110-giac-2.js |
| cfRow | 5832 | 1 | — | 0110-giac-2.js |
| cfCol | 5833 | 1 | — | 0110-giac-2.js |
| cfOp | 5834 | 1 | — | 0110-giac-2.js |
| cfBig | 5835 | 1 | — | 0110-giac-2.js |
| cfT | 5836 | 1 | — | 0110-giac-2.js |
| cfLbl | 5837 | 1 | — | 0110-giac-2.js |
| textWidth | 5937 | 1 | — | 0110-giac-2.js |
| cfTeX | 5939 | 1 | — | 0110-giac-2.js |
| renderTeX | 5940 | 4 | — | 0110-giac-2.js |
| scanBox | 5948 | 11 | — | 0110-giac-2.js |
| boxText | 5960 | 5 | — | 0110-giac-2.js |
| isName | 5965 | 1 | — | 0110-giac-2.js |
| asUnknown | 5968 | 5 | — | 0110-giac-2.js |
| formUnknown | 5976 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5978 | 9 | — | 0110-giac-2.js |
| formVar | 5988 | 5 | — | 0110-giac-2.js |
| formValue | 5993 | 10 | — | 0110-giac-2.js |
| eqNames | 6004 | 4 | — | 0110-giac-2.js |
| countEq | 6008 | 1 | — | 0110-giac-2.js |
| formProblems | 6010 | 36 | — | 0110-giac-2.js |
| formMissing | 6047 | 9 | — | 0110-giac-2.js |
| openForm | 6057 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6180 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6242 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6266 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6316 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6320 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6355 | 7 | — | 0110-giac-2.js |
| showCellPos | 6362 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6367 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6395 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6405 | 1 | — | 0110-giac-2.js |
| buildEquations | 6406 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6440 | 2 | — | 0110-giac-2.js |
| removeEquation | 6442 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6453 | 6 | — | 0110-giac-2.js |
| eqSide | 6460 | 5 | — | 0110-giac-2.js |
| solveExpr | 6465 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6479 | 4 | — | 0110-giac-2.js |
| closeForm | 6483 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6495 | 4 | — | 0110-giac-2.js |
| focusBox | 6502 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6511 | 11 | — | 0110-giac-2.js |
| formEnter | 6525 | 17 | — | 0110-giac-2.js |
| formChanged | 6542 | 68 | — | 0110-giac-2.js |
| revealResult | 6614 | 14 | — | 0110-giac-2.js |
| formInsert | 6629 | 17 | — | 0110-giac-2.js |
| formCalculate | 6646 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6679 | 8 | — | 0110-giac-2.js |
| formRestore | 6687 | 8 | — | 0110-giac-2.js |
| formRemember | 6696 | 19 | — | 0110-giac-2.js |
| keepDraft | 6718 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6723 | 5 | — | 0110-giac-2.js |
| formStep | 6729 | 14 | — | 0110-giac-2.js |
| formClear | 6743 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6754 | 23 | — | 0110-giac-2.js |
| matrixCells | 6778 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6788 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6801 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6818 | 11 | — | 0110-giac-2.js |
| pasteValue | 6831 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6839 | 10 | — | 0110-giac-2.js |
| pastedValues | 6850 | 12 | — | 0110-giac-2.js |
| pasteText | 6864 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6870 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6937 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6946 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6975 | 27 | — | 0110-giac-2.js |
| parseBlock | 7002 | 17 | — | 0110-giac-2.js |
| formPaste | 7019 | 42 | — | 0110-giac-2.js |
| splitTop | 7063 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7074 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7117 | 9 | — | 0110-giac-2.js |
| hasX | 7132 | 1 | — | 0110-giac-2.js |
| r6 | 7133 | 1 | — | 0110-giac-2.js |
| eqVars | 7134 | 4 | — | 0110-giac-2.js |
| formGraphable | 7138 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7158 | 12 | — | 0110-giac-2.js |
| around | 7170 | 1 | — | 0110-giac-2.js |
| pairText | 7171 | 1 | — | 0110-giac-2.js |
| formGraph | 7172 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7256 | 11 | — | 0120-giac-3.js |
| plotSystem | 7268 | 15 | — | 0120-giac-3.js |
| matrixRows | 7294 | 15 | — | 0120-giac-3.js |
| graphRoute | 7309 | 32 | — | 0120-giac-3.js |
| graphOf | 7341 | 23 | — | 0120-giac-3.js |
| graphLabel | 7365 | 2 | — | 0120-giac-3.js |
| plottable | 7372 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7381 | 1 | — | 0120-giac-3.js |
| beforeClose | 7383 | 4 | — | 0120-giac-3.js |
| selectBox | 7389 | 17 | — | 0120-giac-3.js |
| firstPart | 7408 | 1 | — | 0120-giac-3.js |
| referenceParts | 7422 | 1 | — | 0120-giac-3.js |
| referenceText | 7423 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7424 | 1 | — | 0120-giac-3.js |
| lineRefs | 7426 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7427 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7454 | 20 | — | 0120-giac-3.js |
| putAns | 7477 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7488 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7490 | 1 | — | 0120-giac-3.js |
| rowValue | 7521 | 8 | — | 0120-giac-3.js |
| insertText | 7532 | 1 | — | 0120-giac-3.js |
| wrapValue | 7533 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7536 | 7 | — | 0120-giac-3.js |
| roundHowText | 7544 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7550 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7556 | 1 | — | 0120-giac-3.js |
| sureZeros | 7561 | 5 | — | 0120-giac-3.js |
| farFrom | 7567 | 8 | — | 0120-giac-3.js |
| halfUlp | 7576 | 1 | — | 0120-giac-3.js |
| keptValue | 7584 | 7 | — | 0120-giac-3.js |
| applyUnc | 7593 | 1 | — | 0120-giac-3.js |
| settlePM | 7598 | 1 | — | 0120-giac-3.js |
| settleUnc | 7603 | 22 | — | 0120-giac-3.js |
| pmRight | 7642 | 1 | — | 0120-giac-3.js |
| lossKind | 7643 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7658 | 1 | — | 0120-giac-3.js |
| lossFound | 7661 | 18 | — | 0120-giac-3.js |
| settleLoss | 7681 | 34 | — | 0120-giac-3.js |
| lossPreview | 7717 | 6 | — | 0120-giac-3.js |
| decParts | 7725 | 1 | — | 0120-giac-3.js |
| sigDigits | 7727 | 1 | — | 0120-giac-3.js |
| roundSig | 7729 | 1 | — | 0120-giac-3.js |
| decAgree | 7731 | 1 | — | 0120-giac-3.js |
| curPrecision | 7733 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7737 | 1 | — | 0120-giac-3.js |
| ansBack | 7753 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7771 | 1 | — | 0120-giac-3.js |
| bigGet | 7777 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7780 | 1 | — | 0120-giac-3.js |
| bigTried | 7781 | 1 | — | 0120-giac-3.js |
| hpGet | 7782 | 1 | — | 0120-giac-3.js |
| selUnc | 7786 | 5 | — | 0120-giac-3.js |
| lineUsable | 7792 | 1 | — | 0120-giac-3.js |
| refApprox | 7794 | 6 | — | 0120-giac-3.js |
| refineRefs | 7804 | 36 | — | 0120-giac-3.js |
| askExact | 7846 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7854 | 10 | — | 0120-giac-3.js |
| knowSure | 7866 | 26 | — | 0120-giac-3.js |
| sureRefs | 7893 | 1 | — | 0120-giac-3.js |
| lineAgain | 7899 | 1 | — | 0120-giac-3.js |
| ungrouped | 7900 | 1 | — | 0120-giac-3.js |
| bigExact | 7901 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7942 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7954 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7960 | 4 | — | 0120-giac-3.js |
| insertResult | 7965 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8003 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8012 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8014 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8020 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8021 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8029 | 1 | — | 0120-giac-3.js |
| renderHistory | 8037 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8076 | 4 | — | 0120-giac-3.js |
| drawOlder | 8080 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8095 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8099 | 12 | — | 0120-giac-3.js |
| historyItem | 8112 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8175 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8201 | 16 | — | 0120-giac-3.js |
| oneItems | 8223 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8224 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8225 | 11 | — | 0120-giac-3.js |
| oneLines | 8236 | 14 | — | 0120-giac-3.js |
| edgeFade | 8252 | 6 | — | 0120-giac-3.js |
| fadeSel | 8262 | 1 | — | 0120-giac-3.js |
| fadesIn | 8263 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8276 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8285 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8311 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8362 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8363 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8371 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8405 | 93 | — | 0120-giac-3.js |
| functionOfX | 8501 | 8 | — | 0120-giac-3.js |
| outerParens | 8510 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8529 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8588 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8598 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8608 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8621 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8625 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8637 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8639 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8652 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8655 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8675 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8681 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8682 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8689 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8719 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8720 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8724 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8742 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8860 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8907 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9093 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9155 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9187 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9208 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10322 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10336 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10339 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10346 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10367 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10368 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10380 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10390 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10452 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10492 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10621 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10663 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10670 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10671 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10683 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10684 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10685 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10686 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10692 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10718 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10726 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10792 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10834 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10843 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10852 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10861 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10871 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10885 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10901 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10906 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10918 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10919 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10921 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10924 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10930 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10942 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10943 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10945 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10952 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10970 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10981 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10986 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11000 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11015 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11029 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11030 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11032 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11075 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11093 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11101 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11122 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11123 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11135 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11148 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11182 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11196 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11349 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11358 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11376 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11385 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11406 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11412 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11433 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11439 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11449 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11464 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11496 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11501 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11540 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11569 | 17 | — | 0150-a-line-of-the.js |
| panel | 11588 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11633 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11702 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11710 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11731 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11736 | 14 | — | 0160-examples.js |
| runStarter | 11750 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11760 | 1 | — | 0160-examples.js |
| useExample | 11902 | 5 | — | 0160-examples.js |
| openExamples | 11907 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11941 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11976 | 7 | — | 0170-catalogs.js |
| catName | 12020 | 1 | — | 0170-catalogs.js |
| openCatalog | 12139 | 73 | — | 0170-catalogs.js |
| catalogRow | 12212 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12246 | 11 | — | 0170-catalogs.js |
| useItem | 12257 | 5 | — | 0170-catalogs.js |
| unitText | 12299 | 5 | — | 0170-catalogs.js |
| loadSugData | 12304 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12311 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12339 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12355 | 15 | — | 0170-catalogs.js |
| unitsIn | 12372 | 14 | — | 0170-catalogs.js |
| unitNote | 12386 | 1 | — | 0170-catalogs.js |
| conversionChips | 12421 | 13 | — | 0170-catalogs.js |
| nameChips | 12436 | 40 | — | 0170-catalogs.js |
| unitCategory | 12477 | 4 | — | 0170-catalogs.js |
| showSuggest | 12481 | 11 | — | 0170-catalogs.js |
| applySuggest | 12493 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12514 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12556 | 62 | — | 0170-catalogs.js |
| argContext | 12623 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12641 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12677 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12705 | 1 | — | 0180-plot.js |
| topParts | 12707 | 12 | — | 0180-plot.js |
| topEquals | 12720 | 9 | — | 0180-plot.js |
| lineItems | 12732 | 28 | — | 0180-plot.js |
| equal2dKey | 12764 | 1 | — | 0180-plot.js |
| equal2dFor | 12765 | 9 | — | 0180-plot.js |
| plotItems | 12774 | 7 | — | 0180-plot.js |
| itemDefines | 12784 | 1 | — | 0180-plot.js |
| boxKind | 12799 | 1 | — | 0180-plot.js |
| tRange | 12801 | 1 | — | 0180-plot.js |
| sampleCurve | 12803 | 27 | — | 0180-plot.js |
| marchCells | 12832 | 48 | — | 0180-plot.js |
| gridAxis | 12880 | 1 | — | 0180-plot.js |
| computeImplicit | 12882 | 50 | — | 0180-plot.js |
| implicitWindow | 12933 | 8 | — | 0180-plot.js |
| shownExpr | 12944 | 1 | — | 0180-plot.js |
| setItems | 12945 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12985 | 1 | — | 0190-sliders.js |
| sliderLetters | 12987 | 10 | — | 0190-sliders.js |
| withSliders | 12998 | 7 | — | 0190-sliders.js |
| sliderOf | 13008 | 9 | — | 0190-sliders.js |
| sliderSet | 13017 | 5 | — | 0190-sliders.js |
| sliderValues | 13022 | 5 | — | 0190-sliders.js |
| sliderShown | 13027 | 1 | — | 0190-sliders.js |
| sliderBox | 13030 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13158 | 22 | — | 0190-sliders.js |
| sliderGif | 13182 | 39 | — | 0190-sliders.js |
| frameWithBand | 13222 | 12 | — | 0190-sliders.js |
| closedCurve | 13236 | 6 | — | 0190-sliders.js |
| selfCrossings | 13248 | 35 | — | 0190-sliders.js |
| crossesItself | 13283 | 38 | — | 0190-sliders.js |
| overlapShare | 13324 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13360 | 1 | — | 0190-sliders.js |
| curveValue | 13361 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13377 | 23 | — | 0190-sliders.js |
| computeCurves | 13400 | 12 | — | 0190-sliders.js |
| curvesBox | 13413 | 8 | — | 0190-sliders.js |
| drawCurves | 13421 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13441 | 10 | — | 0190-sliders.js |
| openPlot | 13451 | 207 | — | 0190-sliders.js |
| openPlotWith | 13666 | 30 | — | 0190-sliders.js |
| askEngine | 13701 | 4 | — | 0190-sliders.js |
| askNumber | 13710 | 4 | — | 0190-sliders.js |
| askText | 13716 | 1 | — | 0190-sliders.js |
| withoutC | 13720 | 8 | — | 0190-sliders.js |
| applyPending | 13729 | 45 | — | 0190-sliders.js |
| compute | 13774 | 98 | — | 0190-sliders.js |
| autoView | 13872 | 50 | — | 0190-sliders.js |
| ctlRoom | 13923 | 4 | — | 0190-sliders.js |
| withoutRoom | 13928 | 5 | — | 0190-sliders.js |
| gifRoom | 13934 | 5 | — | 0190-sliders.js |
| niceStep | 13939 | 6 | — | 0190-sliders.js |
| engineNum | 13946 | 3 | — | 0190-sliders.js |
| fmt | 13950 | 7 | — | 0190-sliders.js |
| gridValues | 13959 | 8 | — | 0190-sliders.js |
| viewOk | 13968 | 4 | — | 0190-sliders.js |
| draw | 13972 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14083 | 27 | — | 0190-sliders.js |
| shortValue | 14112 | 10 | — | 0190-sliders.js |
| zoom | 14122 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14153 | 134 | — | 0190-sliders.js |
| showPoint | 14287 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14313 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14361 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14362 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14367 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14383 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14387 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14388 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14403 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14432 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14442 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14463 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14515 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14519 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14520 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14522 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14526 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14537 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14548 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14558 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14584 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14600 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14621 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14628 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14635 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14654 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14672 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14674 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14687 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14714 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14716 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14721 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14734 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14742 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14744 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14764 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14787 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14793 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14800 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14819 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14850 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14862 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14875 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14877 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14882 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14888 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14889 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14891 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14892 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14899 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14910 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14938 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15006 | 62 | — | 0230-area.js |
| syncAreaBox | 15069 | 8 | — | 0230-area.js |
| setAreaOpen | 15079 | 11 | — | 0230-area.js |
| revToggled | 15092 | 11 | — | 0230-area.js |
| revFailed | 15111 | 6 | — | 0230-area.js |
| revLit | 15117 | 1 | — | 0230-area.js |
| revTo3d | 15118 | 25 | — | 0230-area.js |
| revHint | 15145 | 13 | — | 0230-area.js |
| revReady | 15160 | 7 | — | 0230-area.js |
| buildShapes | 15171 | 27 | — | 0230-area.js |
| buildShapes2d | 15198 | 1 | — | 0230-area.js |
| drawShape2d | 15201 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15213 | 23 | — | 0230-area.js |
| areaG | 15236 | 1 | — | 0230-area.js |
| areaTyped | 15240 | 1 | — | 0230-area.js |
| areaPairChanged | 15241 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15313 | 16 | — | 0230-area.js |
| findCrossings | 15333 | 35 | — | 0230-area.js |
| crossingsOver | 15371 | 12 | — | 0230-area.js |
| niceNumber | 15385 | 14 | — | 0230-area.js |
| short | 15399 | 1 | — | 0230-area.js |
| numberPart | 15401 | 4 | — | 0230-area.js |
| splitRoots | 15406 | 8 | — | 0230-area.js |
| computeArea | 15417 | 11 | — | 0230-area.js |
| areaNotDrawn | 15429 | 10 | — | 0230-area.js |
| areaKey | 15440 | 4 | — | 0230-area.js |
| showAreaMode | 15444 | 7 | — | 0230-area.js |
| setAreaMode | 15451 | 11 | — | 0230-area.js |
| revealArea | 15463 | 9 | — | 0230-area.js |
| computeAreaOnly | 15473 | 75 | — | 0230-area.js |
| seriesY | 15550 | 11 | — | 0230-area.js |
| drawArea | 15561 | 88 | — | 0230-area.js |
| fmtK | 15650 | 5 | — | 0230-area.js |
| revState | 15656 | 4 | — | 0230-area.js |
| revUndoable | 15660 | 12 | — | 0230-area.js |
| revRestore | 15672 | 7 | — | 0230-area.js |
| revOpen | 15680 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15699 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15700 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15702 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15707 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15719 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15722 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15737 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15771 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15778 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15786 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15807 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15817 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15821 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15876 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15878 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16016 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16043 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16125 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16269 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16301 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16314 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16330 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16331 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16333 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16345 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16358 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16365 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16369 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16380 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16586 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16603 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16768 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16786 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16789 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16813 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16833 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16840 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16865 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16878 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16944 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17057 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17092 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17105 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17135 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17157 | 1 | — | 0260-volume.js |
| shapeTo3d | 17159 | 7 | — | 0260-volume.js |
| buildVolume3d | 17166 | 143 | — | 0260-volume.js |
| volumeAuto | 17311 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17323 | 6 | — | 0260-volume.js |
| drawSphere | 17331 | 26 | — | 0260-volume.js |
| clearVolume | 17358 | 8 | — | 0260-volume.js |
| setVolumeShade | 17368 | 15 | — | 0260-volume.js |
| solidNow | 17391 | 7 | — | 0260-volume.js |
| showSolidValues | 17398 | 17 | — | 0260-volume.js |
| solidRefresh | 17416 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17421 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17428 | 30 | — | 0260-volume.js |
| volumeSetup | 17459 | 10 | — | 0260-volume.js |
| realRegion | 17479 | 10 | — | 0260-volume.js |
| findRealRegion | 17489 | 58 | — | 0260-volume.js |
| signChanges | 17548 | 9 | — | 0260-volume.js |
| polar | 17557 | 1 | — | 0260-volume.js |
| regionExpr | 17560 | 6 | — | 0260-volume.js |
| regionNumeric | 17568 | 10 | — | 0260-volume.js |
| regionDigits | 17579 | 1 | — | 0260-volume.js |
| regionExact | 17585 | 1 | — | 0260-volume.js |
| regionIntegral | 17588 | 9 | — | 0260-volume.js |
| aboutValue | 17598 | 1 | — | 0260-volume.js |
| computeVolume | 17601 | 32 | — | 0260-volume.js |
| encOffer | 17636 | 9 | — | 0260-volume.js |
| computeSurface | 17647 | 64 | — | 0260-volume.js |
| encD | 17734 | 1 | — | 0260-volume.js |
| encGrid | 17736 | 5 | — | 0260-volume.js |
| encParts | 17742 | 22 | — | 0260-volume.js |
| encEdge | 17766 | 14 | — | 0260-volume.js |
| nearSimples | 17781 | 12 | — | 0260-volume.js |
| nearSimple | 17793 | 1 | — | 0260-volume.js |
| shiftSq | 17795 | 1 | — | 0260-volume.js |
| encValues | 17797 | 1 | — | 0260-volume.js |
| encRound | 17799 | 39 | — | 0260-volume.js |
| encRect | 17840 | 33 | — | 0260-volume.js |
| encSum | 17875 | 28 | — | 0260-volume.js |
| encNumeric | 17905 | 6 | — | 0260-volume.js |
| encText | 17912 | 12 | — | 0260-volume.js |
| encExpr | 17926 | 13 | — | 0260-volume.js |
| encIntegral | 17941 | 20 | — | 0260-volume.js |
| encRegion | 17964 | 34 | — | 0260-volume.js |
| computeEnclosed | 17999 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18089 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18090 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18103 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18115 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18136 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18138 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18238 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18311 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18328 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18328 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18330 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18337 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18352 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18360 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18366 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18400 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18410 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18422 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18506 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18512 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18521 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18593 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18595 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18604 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18629 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18660 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18726 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18746 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18759 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18770 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18771 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18777 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18827 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18828 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18834 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18858 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18867 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18898 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18905 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18908 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18915 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18933 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18937 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18961 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18968 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18973 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18974 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19158 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19171 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19221 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19229 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19245 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19279 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19297 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19298 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19305 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19311 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19323 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19328 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19343 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19362 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19383 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19433 | 10 | — | 0290-3d-plot-1.js |
| labText | 19444 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19447 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19448 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19459 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19474 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19479 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19498 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19513 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19542 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19544 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19546 | 1 | — | 0290-3d-plot-1.js |
| digits | 19548 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19558 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19562 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19569 | 29 | — | 0290-3d-plot-1.js |
| digText | 19599 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19608 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19610 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19612 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19616 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19628 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19708 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19717 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19733 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19740 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19913 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19940 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19969 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19990 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20002 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20015 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20028 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20086 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20089 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20118 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20196 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20227 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20268 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20313 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20320 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20326 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20335 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20340 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20346 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20347 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20348 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20352 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20353 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20354 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20362 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20414 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20438 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20495 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20525 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20556 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20580 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20587 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20642 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20649 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20860 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20879 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20922 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20925 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20926 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20928 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20932 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20938 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21053 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21102 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21122 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21257 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21270 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21327 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21448 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21613 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21656 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21856 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21877 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21879 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21890 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21909 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21940 | 1 | — | 0310-3d-plot-3.js |
| pp | 21942 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21945 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21952 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21962 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21969 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22007 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22047 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22055 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22062 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22092 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22094 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22101 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22118 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22132 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22207 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22322 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22392 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22421 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22474 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22499 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22558 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22570 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22822 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22826 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23609 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23622 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23643 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23674 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23894 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23895 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23897 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23906 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23907 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23909 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23912 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23913 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23919 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23930 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23931 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23944 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23977 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23991 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24011 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24034 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24058 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24079 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24094 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24114 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24140 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24150 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24174 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24187 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24213 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24750 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24756 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24758 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24777 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24835 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24839 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24845 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24853 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24865 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25069 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25072 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25075 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25076 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25077 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25103 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25110 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25122 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25131 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25151 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25174 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25180 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25184 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25203 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25241 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25285 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25319 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25321 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25322 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25328 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25330 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25342 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25355 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25367 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25378 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25397 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25410 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25432 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25439 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25451 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25456 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25501 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25529 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25544 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25581 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25649 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25869 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25894 | 14 | — | 0380-user-definitions.js |
| noteNames | 25909 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25925 | 27 | — | 0380-user-definitions.js |
| renameDef | 25956 | 9 | — | 0380-user-definitions.js |
| defsNow | 25966 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25972 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25988 | 1 | — | 0380-user-definitions.js |
| openDefs | 25989 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26133 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26141 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26160 | 9 | — | 0390-exchange-rates.js |
| openRates | 26169 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26203 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26213 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26214 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26223 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26234 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26244 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26288 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26309 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26321 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26334 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26347 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26348 | 28 | — | 0400-history-search-selection.js |
| selKey | 26381 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26382 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26406 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26431 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26439 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26468 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26476 | 12 | — | 0400-history-search-selection.js |
| selMore | 26488 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26561 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26566 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26578 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26579 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26595 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26604 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26629 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26654 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26668 | 7 | — | 0410-memory-keys.js |
| showMemory | 26675 | 9 | — | 0410-memory-keys.js |
| memOp | 26690 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26707 | 3 | — | 0410-memory-keys.js |
| memAdd | 26710 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26761 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26778 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26788 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26794 | 5 | — | 0420-what-is-new.js |
| closeNews | 26801 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26802 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26847 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26870 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26871 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26874 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26885 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26887 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26916 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26926 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26931 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26940 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26990 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26992 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27008 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27017 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27026 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27044 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27066 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27084 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27093 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27110 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27113 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27119 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27128 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27138 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27149 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27173 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27194 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27195 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27209 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27215 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27221 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27236 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27340 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27347 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27375 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27381 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27390 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27397 | 4 | — | 0440-everyday-calculations.js |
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
| openUnitPriceTool | 27999 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28090 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28103 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28136 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28199 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28201 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28237 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28270 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28283 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28297 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28358 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28368 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28378 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28481 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28556 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28606 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28679 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28719 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28724 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28730 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28788 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28795 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28797 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28817 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28818 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28819 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28821 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28824 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28825 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28871 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28886 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28890 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28896 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28902 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28948 | 1 | — | 0450-conversion.js |
| fuelFrom | 28949 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28952 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28971 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28973 | 5 | — | 0460-statistics-1.js |
| statNum | 28979 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28994 | 5 | — | 0460-statistics-1.js |
| statVal | 29003 | 4 | — | 0460-statistics-1.js |
| statPlain | 29015 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29026 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29038 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29050 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29063 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29070 | 4 | — | 0460-statistics-1.js |
| statMedian | 29080 | 1 | — | 0460-statistics-1.js |
| statSum | 29084 | 5 | — | 0460-statistics-1.js |
| statOne | 29090 | 17 | — | 0460-statistics-1.js |
| allSame | 29110 | 1 | — | 0460-statistics-1.js |
| statLine | 29113 | 17 | — | 0460-statistics-1.js |
| statR2 | 29132 | 10 | — | 0460-statistics-1.js |
| statModels | 29143 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29262 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29272 | 14 | — | 0460-statistics-1.js |
| slipKey | 29314 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29316 | 155 | — | 0460-statistics-1.js |
| importDecode | 29486 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29503 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29524 | 7 | — | 0460-statistics-1.js |
| importParse | 29532 | 33 | — | 0460-statistics-1.js |
| importFailText | 29565 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29576 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29591 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29666 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29690 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29696 | 2 | — | 0460-statistics-1.js |
| noteWord | 29700 | 1 | — | 0460-statistics-1.js |
| noteUses | 29702 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29716 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30387 | 9 | — | 0460-statistics-1.js |
| DISTS | 30397 | 7 | — | 0460-statistics-1.js |
| distCheck | 30406 | 7 | — | 0460-statistics-1.js |
| distPdf | 30414 | 14 | — | 0460-statistics-1.js |
| distMoments | 30449 | 7 | — | 0470-statistics-2.js |
| distRange | 30456 | 8 | — | 0470-statistics-2.js |
| distExpr | 30470 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30487 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30530 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30558 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30574 | 8 | — | 0470-statistics-2.js |
| tickNum | 30582 | 1 | — | 0470-statistics-2.js |
| binStep | 30586 | 10 | — | 0470-statistics-2.js |
| statPoly | 30597 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30618 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30620 | 1 | — | 0470-statistics-2.js |
| statsNow | 30626 | 1 | — | 0470-statistics-2.js |
| statsWith | 30633 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30645 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30668 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30682 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31420 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31807 | 1 | — | 0480-tools-1.js |
| toolMatches | 31808 | 6 | — | 0480-tools-1.js |
| toolTexts | 31819 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31832 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31841 | 4 | — | 0480-tools-1.js |
| toolMoment | 31850 | 1 | — | 0480-tools-1.js |
| toolCopy | 31851 | 1 | — | 0480-tools-1.js |
| toolKeep | 31852 | 1 | — | 0480-tools-1.js |
| toolMemo | 31854 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31855 | 1 | — | 0480-tools-1.js |
| itApi | 31856 | 8 | — | 0480-tools-1.js |
| loadCAD | 31865 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31871 | 4 | — | 0480-tools-1.js |
| cadApi | 31875 | 12 | — | 0480-tools-1.js |
| openCAD | 31887 | 4 | — | 0480-tools-1.js |
| pickCad | 31893 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31918 | 8 | — | 0480-tools-1.js |
| cadArrived | 31926 | 26 | — | 0480-tools-1.js |
| loadAR | 31953 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31956 | 4 | — | 0480-tools-1.js |
| arApi | 31962 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31969 | 3 | — | 0480-tools-1.js |
| loadTech | 31975 | 4 | — | 0480-tools-1.js |
| jsonOf | 31979 | 1 | — | 0480-tools-1.js |
| techApi | 31980 | 23 | — | 0480-tools-1.js |
| openTech | 32003 | 3 | — | 0480-tools-1.js |
| addToolLine | 32008 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32022 | 1 | — | 0480-tools-1.js |
| itKindOf | 32027 | 15 | — | 0480-tools-1.js |
| itWork | 32042 | 4 | — | 0480-tools-1.js |
| itPreview | 32047 | 8 | — | 0480-tools-1.js |
| itCommit | 32056 | 8 | — | 0480-tools-1.js |
| updateItBand | 32067 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32083 | 3 | — | 0480-tools-1.js |
| useTool | 32086 | 11 | — | 0480-tools-1.js |
| toolRow | 32097 | 5 | — | 0480-tools-1.js |
| openTools | 32102 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32168 | 2 | — | 0480-tools-1.js |
| PV | 32171 | 23 | — | 0480-tools-1.js |
| PHYS | 32196 | 144 | — | 0480-tools-1.js |
| sigDigits | 32341 | 8 | — | 0480-tools-1.js |
| sigRound | 32351 | 13 | — | 0480-tools-1.js |
| unitShow | 32365 | 1 | — | 0480-tools-1.js |
| supNum | 32366 | 1 | — | 0480-tools-1.js |
| unitDim | 32369 | 8 | — | 0480-tools-1.js |
| physValue | 32379 | 14 | — | 0480-tools-1.js |
| physParse | 32394 | 6 | — | 0480-tools-1.js |
| physSolve | 32401 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32442 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32643 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32644 | 1 | — | 0480-tools-1.js |
| prRng | 32647 | 5 | — | 0480-tools-1.js |
| prGcd | 32652 | 1 | — | 0480-tools-1.js |
| prQ | 32653 | 1 | — | 0480-tools-1.js |
| prQtext | 32654 | 1 | — | 0480-tools-1.js |
| prPoly | 32657 | 9 | — | 0480-tools-1.js |
| prMake | 32667 | 75 | — | 0480-tools-1.js |
| prSteps | 32743 | 1 | — | 0480-tools-1.js |
| prAsk | 32744 | 6 | — | 0480-tools-1.js |
| prAnswer | 32751 | 8 | — | 0480-tools-1.js |
| prParts | 32760 | 7 | — | 0480-tools-1.js |
| prJudge | 32768 | 23 | — | 0480-tools-1.js |
| prHint | 32792 | 11 | — | 0480-tools-1.js |
| prRedo | 32803 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32804 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32805 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32809 | 2 | — | 0480-tools-1.js |
| prIsIT | 32811 | 1 | — | 0480-tools-1.js |
| prSub | 32812 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32813 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32814 | 76 | — | 0480-tools-1.js |
| prAskIT | 32890 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32916 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32928 | 18 | — | 0480-tools-1.js |
| prHintIT | 32947 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32975 | 32 | — | 0480-tools-1.js |
| itGoName | 33123 | 6 | — | 0490-tools-2.js |
| itGo | 33129 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33134 | 23 | — | 0490-tools-2.js |
| openITIndex | 33157 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33171 | 13 | — | 0490-tools-2.js |
| prPrint | 33184 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33194 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33304 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33388 | 1 | — | 0490-tools-2.js |
| cardOf | 33397 | 1 | — | 0490-tools-2.js |
| levelName | 33398 | 1 | — | 0490-tools-2.js |
| openLearn | 33399 | 30 | — | 0490-tools-2.js |
| cardGraph | 33430 | 34 | — | 0490-tools-2.js |
| cardExample | 33468 | 18 | — | 0490-tools-2.js |
| cardSection | 33486 | 1 | — | 0490-tools-2.js |
| symLearned | 33503 | 1 | — | 0490-tools-2.js |
| symDictInto | 33504 | 26 | — | 0490-tools-2.js |
| symExample | 33534 | 7 | — | 0490-tools-2.js |
| symSlider | 33542 | 25 | — | 0490-tools-2.js |
| openSymCard | 33568 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33595 | 33 | — | 0490-tools-2.js |
| openCard | 33629 | 34 | — | 0490-tools-2.js |
| autoArgs | 33664 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33674 | 27 | — | 0490-tools-2.js |
| keyWhere | 33705 | 8 | — | 0490-tools-2.js |
| howShown | 33713 | 1 | — | 0490-tools-2.js |
| howGo | 33714 | 1 | — | 0490-tools-2.js |
| howRow | 33715 | 9 | — | 0490-tools-2.js |
| cardForLine | 33725 | 24 | — | 0490-tools-2.js |
| cardKeys | 33750 | 1 | — | 0490-tools-2.js |
| cardHow | 33755 | 7 | — | 0490-tools-2.js |
| lsE | 33763 | 1 | — | 0490-tools-2.js |
| lsS | 33764 | 1 | — | 0490-tools-2.js |
| ownText | 33766 | 1 | — | 0490-tools-2.js |
| lessonFill | 33777 | 10 | — | 0490-tools-2.js |
| prHow | 33789 | 1 | — | 0490-tools-2.js |
| unitSheet | 33792 | 10 | — | 0490-tools-2.js |
| newestLine | 33805 | 1 | — | 0490-tools-2.js |
| openToolId | 33806 | 1 | — | 0490-tools-2.js |
| open3dTry | 33807 | 7 | — | 0490-tools-2.js |
| needLine | 33814 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33815 | 36 | — | 0490-tools-2.js |
| openAppCard | 33851 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33870 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33875 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33883 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33895 | 8 | — | 0500-lists.js |
| openLists | 33903 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33913 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33980 | 2 | — | 0510-result-actions.js |
| copyActs | 33982 | 1 | — | 0510-result-actions.js |
| valueSheet | 33983 | 6 | — | 0510-result-actions.js |
| resultSheet | 33997 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34010 | 7 | — | 0510-result-actions.js |
| keepResult | 34024 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34197 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34402 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34439 | 11 | — | 0520-settings.js |
| fitBar | 34456 | 8 | — | 0520-settings.js |
| fitEntry | 34474 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34490 | 10 | — | 0520-settings.js |
| precisionSheet | 34501 | 14 | — | 0520-settings.js |
| cycle | 34515 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34541 | 5 | — | 0530-about.js |
| shareApp | 34547 | 6 | — | 0530-about.js |
| sendFeedback | 34555 | 9 | — | 0530-about.js |
| openAbout | 34564 | 51 | — | 0530-about.js |
| loadLicenses | 34616 | 10 | — | 0530-about.js |
| openLicenses | 34626 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34656 | 1 | — | 0540-pro.js |
| proPrompt | 34662 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34699 | 5 | — | 0540-pro.js |
| openTerms | 34707 | 1 | — | 0540-pro.js |
| cautionLine | 34713 | 4 | — | 0540-pro.js |
| joinSentences | 34718 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34723 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34735 | 1 | — | 0540-pro.js |
| PRO_LINE | 34737 | 24 | — | 0540-pro.js |
| PRO_INFO | 34762 | 32 | — | 0540-pro.js |
| proFeatures | 34798 | 7 | — | 0540-pro.js |
| proIco | 34828 | 6 | — | 0540-pro.js |
| freeFeatures | 34835 | 6 | — | 0540-pro.js |
| openPro | 34841 | 7 | — | 0540-pro.js |
| proStrip | 34852 | 18 | — | 0540-pro.js |
| fillPro | 34870 | 78 | — | 0540-pro.js |
| buyPro | 34948 | 4 | — | 0540-pro.js |
| restorePro | 34952 | 5 | — | 0540-pro.js |
| proChanged | 34958 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34974 | 30 | — | 0550-export.js |
| plainNumber | 35009 | 4 | — | 0550-export.js |
| clearHistImport | 35021 | 4 | histImport | 0550-export.js |
| importHistory | 35025 | 6 | histImport | 0550-export.js |
| csvContext | 35046 | 6 | — | 0550-export.js |
| readContext | 35052 | 13 | — | 0550-export.js |
| mapSnapshot | 35065 | 1 | — | 0550-export.js |
| fitFormOk | 35070 | 1 | — | 0550-export.js |
| histArith | 35076 | 28 | — | 0550-export.js |
| histValueOk | 35104 | 1 | — | 0550-export.js |
| histDec | 35112 | 1 | — | 0550-export.js |
| histKindCell | 35120 | 1 | — | 0550-export.js |
| histValueCell | 35127 | 1 | — | 0550-export.js |
| histSolFits | 35130 | 9 | — | 0550-export.js |
| histValueFits | 35142 | 21 | — | 0550-export.js |
| histToolFromFile | 35167 | 15 | — | 0550-export.js |
| histKeyExpr | 35183 | 1 | — | 0550-export.js |
| histFromComma | 35185 | 7 | — | 0550-export.js |
| histFromFile | 35196 | 6 | — | 0550-export.js |
| histExprFromFile | 35205 | 4 | — | 0550-export.js |
| histMinute | 35211 | 1 | — | 0550-export.js |
| histFileSame | 35224 | 23 | — | 0550-export.js |
| histAnswerKey | 35250 | 6 | — | 0550-export.js |
| histSameLine | 35259 | 2 | — | 0550-export.js |
| renumberRead | 35265 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35280 | 6 | — | 0550-export.js |
| parseHistoryFile | 35287 | 91 | — | 0550-export.js |
| histCsvKey | 35403 | 1 | — | 0550-export.js |
| readHistoryFile | 35412 | 85 | histPinned | 0550-export.js |
| historyFileText | 35501 | 1 | — | 0550-export.js |
| exportHistory | 35504 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35535 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35540 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35548 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35558 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35564 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35573 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35591 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35621 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35644 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35651 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35686 | 7 | — | 0570-back-pause.js |
| resetKeys | 35697 | 5 | — | 0570-back-pause.js |
| resetSheet | 35702 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35727 | 12 | — | 0570-back-pause.js |
| undoReady | 35741 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35745 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35747 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35750 | 7 | — | 0570-back-pause.js |
| resetAll | 35757 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35787 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35796 | 23 | — | 0570-back-pause.js |
| defsOf | 35819 | 1 | — | 0570-back-pause.js |
| namesGone | 35821 | 10 | — | 0570-back-pause.js |
| putBackLater | 35834 | 7 | — | 0570-back-pause.js |
| lostSheet | 35843 | 10 | — | 0570-back-pause.js |
| resetUndo | 35853 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35914 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35923 | 4 | — | 0570-back-pause.js |
| plainObj | 35927 | 1 | — | 0570-back-pause.js |
| keptInner | 35929 | 1 | — | 0570-back-pause.js |
| nameOk | 35931 | 1 | — | 0570-back-pause.js |
| textOk | 35932 | 1 | — | 0570-back-pause.js |
| defVarOk | 35933 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35934 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35937 | 2 | — | 0570-back-pause.js |
| backupValue | 35940 | 57 | — | 0570-back-pause.js |
| backupCheck | 36000 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36049 | 4 | — | 0570-back-pause.js |
| utf8Size | 36074 | 10 | — | 0570-back-pause.js |
| megabytes | 36084 | 1 | — | 0570-back-pause.js |
| groupedInt | 36085 | 1 | — | 0570-back-pause.js |
| backupOver | 36087 | 35 | — | 0570-back-pause.js |
| backupData | 36123 | 24 | — | 0570-back-pause.js |
| backupExport | 36147 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36184 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36198 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36216 | 13 | — | 0570-back-pause.js |
| backupArrived | 36230 | 7 | — | 0570-back-pause.js |
| backupSheet | 36238 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36268 | 1 | — | 0570-back-pause.js |
| defineEach | 36270 | 12 | — | 0570-back-pause.js |
| backupApply | 36282 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36333 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36334 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36367 | 3 | — | 0580-boot.js |
| activeSkin | 36370 | 1 | — | 0580-boot.js |
| skinFace | 36372 | 6 | — | 0580-boot.js |
| openSettingAt | 36379 | 8 | — | 0580-boot.js |
| openThemes | 36388 | 5 | — | 0580-boot.js |
| closeSkinTip | 36398 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36399 | 21 | skinTip | 0580-boot.js |
| tellBars | 36423 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36433 | 7 | — | 0580-boot.js |
| addKeyHint | 36441 | 4 | — | 0580-boot.js |
| syncKeyHints | 36445 | 6 | — | 0580-boot.js |
| fitKeyHints | 36453 | 13 | — | 0580-boot.js |
| applyTheme | 36467 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36498 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36522 | 20 | — | 0580-boot.js |
| chooseLanguage | 36545 | 5 | — | 0580-boot.js |
| langAutoLabel | 36551 | 5 | — | 0580-boot.js |
| langAutoNote | 36556 | 1 | — | 0580-boot.js |
| setLanguage | 36557 | 25 | — | 0580-boot.js |
| boot | 36606 | 28 | — | 0580-boot.js |
| startupMark | 36639 | 8 | — | 0580-boot.js |
| startEngine | 36647 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
