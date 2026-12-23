# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,550、ページの関数の一番上の関数 1,608、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22684 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30527 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29561 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24071 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5000 | 260 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22428 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25507 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27437 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13309 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34043 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16238 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24723 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21514 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32288 | 193 | tools | 0480-tools-1.js |
| openWhole | 8716 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18832 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31265 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20507 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19598 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16461 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21306 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29161 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11054 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32041 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17024 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25847 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 15983 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4485 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15736 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14011 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11215 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1714 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2706 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27671 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1581 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10446 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1721 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2211 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2447 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26017 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7845 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2671 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26145 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29434 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1718 | 46 | 2 | keepLine, releaseKept |
| histSel | 1696 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1723 | 7 | 2 | liveCell, liveCellOff |
| page | 2005 | 7 | 2 | setPage, settingsChanged |
| sugData | 12131 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1698 | 5 | 2 | memAdd, memOp |
| backupTip | 36178 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1696 | 4 | 2 | closeNews, showNews |
| fromBand | 1724 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4975 | 4 | 2 | commit, commitWork |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 4975 | 3 | 2 | commit, commitWork |
| skinTip | 36243 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1696 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1723 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1794 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1722 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4975 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11588 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12131 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34864 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 44 | 1 | applyNumFmt |
| commaMode | 895 | 35 | 1 | applyNumFmt |
| engineReady | 3268 | 11 | 1 | startEngine |
| ansNos | 1598 | 9 | 1 | setAnsNos |
| PRO | 1147 | 6 | 1 | proChanged |
| keysFolded | 2255 | 6 | 1 | foldKeys |
| dualKeys | 2211 | 5 | 1 | applyDualKeys |
| histTouching | 1737 | 4 | 1 | histTouchEnd |
| rpnKeys | 2164 | 4 | 1 | buildKeypad |
| digitsSeen | 26874 | 4 | 1 | digitsMark |
| histReveal | 1727 | 3 | 1 | revealHistLine |
| pinch | 1854 | 3 | 1 | bindPinch |
| engineName | 34377 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1722 | 2 | 1 | showPreview |
| progEl | 2383 | 2 | 1 | progBand |
| previewTimer | 3268 | 2 | 1 | exprChanged |
| busyTimer | 4975 | 2 | 1 | commitWork |
| flashTimer | 5281 | 2 | 1 | flashRecorded |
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
| mlDrawn | 2827 | 1 | — | 0080-elements-1.js |
| mlFromField | 2830 | 12 | — | 0080-elements-1.js |
| mlChanged | 2843 | 12 | — | 0080-elements-1.js |
| mlWords | 2856 | 5 | — | 0080-elements-1.js |
| mlTeX | 2866 | 15 | — | 0080-elements-1.js |
| mlInsert | 2882 | 11 | — | 0080-elements-1.js |
| mlAction | 2894 | 9 | — | 0080-elements-1.js |
| action | 2903 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2993 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3111 | 14 | — | 0080-elements-1.js |
| autosize | 3125 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3147 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3154 | 15 | — | 0080-elements-1.js |
| revealX | 3169 | 15 | — | 0080-elements-1.js |
| focusExpr | 3184 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3202 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3235 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3251 | 7 | — | 0090-elements-2.js |
| normalizeField | 3258 | 7 | — | 0090-elements-2.js |
| noteField | 3275 | 9 | — | 0090-elements-2.js |
| stepField | 3284 | 13 | — | 0090-elements-2.js |
| syncTyping | 3299 | 1 | — | 0090-elements-2.js |
| exprChanged | 3300 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3321 | 1 | — | 0090-elements-2.js |
| asRead | 3322 | 1 | — | 0090-elements-2.js |
| treeProblem | 3324 | 16 | — | 0090-elements-2.js |
| isOpen | 3341 | 1 | — | 0090-elements-2.js |
| updateMathView | 3345 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3375 | 8 | — | 0090-elements-2.js |
| mathMarks | 3386 | 9 | — | 0090-elements-2.js |
| naturalSource | 3398 | 8 | — | 0090-elements-2.js |
| revealAt | 3406 | 10 | — | 0090-elements-2.js |
| revealIn | 3417 | 5 | — | 0090-elements-2.js |
| inputNotes | 3454 | 74 | — | 0090-elements-2.js |
| withNotes | 3530 | 10 | — | 0090-elements-2.js |
| previewFor | 3542 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3567 | 9 | — | 0090-elements-2.js |
| previewRefs | 3579 | 9 | — | 0090-elements-2.js |
| runPreview | 3588 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3625 | 16 | — | 0090-elements-2.js |
| shownText | 3642 | 6 | — | 0090-elements-2.js |
| displayResult | 3648 | 6 | — | 0090-elements-2.js |
| copyResultText | 3656 | 5 | — | 0090-elements-2.js |
| latexOf | 3664 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3698 | 20 | — | 0090-elements-2.js |
| ungroupText | 3720 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3726 | 4 | — | 0090-elements-2.js |
| resultText | 3730 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3741 | 40 | — | 0090-elements-2.js |
| supText | 3794 | 1 | — | 0090-elements-2.js |
| topApprox | 3796 | 13 | — | 0090-elements-2.js |
| resultLines | 3810 | 7 | — | 0090-elements-2.js |
| hasUnits | 3818 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3824 | 7 | — | 0090-elements-2.js |
| numberNodes | 3834 | 41 | — | 0090-elements-2.js |
| plainInto | 3876 | 14 | — | 0090-elements-2.js |
| groupText | 3896 | 14 | — | 0090-elements-2.js |
| mathWords | 3914 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3978 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4009 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4046 | 7 | — | 0090-elements-2.js |
| showResult | 4053 | 20 | — | 0090-elements-2.js |
| showReply | 4073 | 1 | — | 0090-elements-2.js |
| fitLines | 4076 | 27 | — | 0090-elements-2.js |
| isMathWord | 4106 | 1 | — | 0090-elements-2.js |
| mathResult | 4109 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4249 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4250 | 6 | — | 0090-elements-2.js |
| localMessage | 4256 | 13 | — | 0090-elements-2.js |
| sayable | 4277 | 1 | — | 0090-elements-2.js |
| POLE | 4278 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4279 | 1 | — | 0090-elements-2.js |
| typedCall | 4281 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4285 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4296 | 1 | — | 0100-giac-1.js |
| casKind | 4300 | 4 | — | 0100-giac-1.js |
| lateReply | 4304 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4306 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4317 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4318 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4328 | 7 | — | 0100-giac-1.js |
| casHint | 4336 | 13 | — | 0100-giac-1.js |
| casLoad | 4352 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4356 | 9 | — | 0100-giac-1.js |
| casFailText | 4367 | 1 | — | 0100-giac-1.js |
| casPlain | 4374 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4375 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4380 | 6 | — | 0100-giac-1.js |
| casChecks | 4389 | 1 | — | 0100-giac-1.js |
| casSame | 4390 | 1 | — | 0100-giac-1.js |
| casClose | 4390 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4391 | 1 | — | 0100-giac-1.js |
| casCheck | 4391 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4398 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4428 | 21 | — | 0100-giac-1.js |
| casAngled | 4454 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4460 | 12 | — | 0100-giac-1.js |
| casSigned | 4475 | 9 | — | 0100-giac-1.js |
| casTry | 4485 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4631 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4654 | 64 | — | 0100-giac-1.js |
| whyNone | 4719 | 6 | — | 0100-giac-1.js |
| topArgs | 4726 | 10 | — | 0100-giac-1.js |
| orderNote | 4738 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4741 | 1 | — | 0100-giac-1.js |
| engineForm | 4742 | 1 | — | 0100-giac-1.js |
| exactAgain | 4753 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4764 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4802 | 15 | — | 0100-giac-1.js |
| quantityName | 4817 | 1 | — | 0100-giac-1.js |
| dimText | 4819 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4831 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4836 | 25 | — | 0100-giac-1.js |
| showPreview | 4869 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4881 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4882 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4883 | 36 | — | 0100-giac-1.js |
| inchHint | 4922 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4933 | 1 | — | 0100-giac-1.js |
| symbolNote | 4936 | 20 | — | 0100-giac-1.js |
| inchNote | 4956 | 11 | — | 0100-giac-1.js |
| cutMessage | 4968 | 6 | — | 0100-giac-1.js |
| commit | 4987 | 13 | committing, stopping | 0100-giac-1.js |
| commitWork | 5000 | 260 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5275 | 1 | — | 0100-giac-1.js |
| keptStale | 5276 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5278 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5282 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5289 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5333 | 19 | — | 0100-giac-1.js |
| releaseKept | 5354 | 31 | kept | 0100-giac-1.js |
| keptCut | 5391 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5439 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5463 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5473 | 16 | — | 0100-giac-1.js |
| definitionMade | 5489 | 24 | — | 0100-giac-1.js |
| setInput | 5513 | 11 | — | 0100-giac-1.js |
| hasAns | 5530 | 1 | — | 0110-giac-2.js |
| ansResolved | 5531 | 14 | — | 0110-giac-2.js |
| ansAgain | 5550 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5574 | 7 | — | 0110-giac-2.js |
| announce | 5606 | 7 | — | 0110-giac-2.js |
| formBoxes | 5639 | 1 | — | 0110-giac-2.js |
| cfRow | 5641 | 1 | — | 0110-giac-2.js |
| cfCol | 5642 | 1 | — | 0110-giac-2.js |
| cfOp | 5643 | 1 | — | 0110-giac-2.js |
| cfBig | 5644 | 1 | — | 0110-giac-2.js |
| cfT | 5645 | 1 | — | 0110-giac-2.js |
| cfLbl | 5646 | 1 | — | 0110-giac-2.js |
| textWidth | 5746 | 1 | — | 0110-giac-2.js |
| cfTeX | 5748 | 1 | — | 0110-giac-2.js |
| renderTeX | 5749 | 4 | — | 0110-giac-2.js |
| scanBox | 5757 | 11 | — | 0110-giac-2.js |
| boxText | 5769 | 5 | — | 0110-giac-2.js |
| isName | 5774 | 1 | — | 0110-giac-2.js |
| asUnknown | 5777 | 5 | — | 0110-giac-2.js |
| formUnknown | 5785 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5787 | 9 | — | 0110-giac-2.js |
| formVar | 5797 | 5 | — | 0110-giac-2.js |
| formValue | 5802 | 10 | — | 0110-giac-2.js |
| eqNames | 5813 | 4 | — | 0110-giac-2.js |
| countEq | 5817 | 1 | — | 0110-giac-2.js |
| formProblems | 5819 | 36 | — | 0110-giac-2.js |
| formMissing | 5856 | 9 | — | 0110-giac-2.js |
| openForm | 5866 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 5989 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6051 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6075 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6125 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6129 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6164 | 7 | — | 0110-giac-2.js |
| showCellPos | 6171 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6176 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6204 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6214 | 1 | — | 0110-giac-2.js |
| buildEquations | 6215 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6249 | 2 | — | 0110-giac-2.js |
| removeEquation | 6251 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6262 | 6 | — | 0110-giac-2.js |
| eqSide | 6269 | 5 | — | 0110-giac-2.js |
| solveExpr | 6274 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6288 | 4 | — | 0110-giac-2.js |
| closeForm | 6292 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6304 | 4 | — | 0110-giac-2.js |
| focusBox | 6311 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6320 | 11 | — | 0110-giac-2.js |
| formEnter | 6334 | 17 | — | 0110-giac-2.js |
| formChanged | 6351 | 68 | — | 0110-giac-2.js |
| revealResult | 6423 | 14 | — | 0110-giac-2.js |
| formInsert | 6438 | 17 | — | 0110-giac-2.js |
| formCalculate | 6455 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6488 | 8 | — | 0110-giac-2.js |
| formRestore | 6496 | 8 | — | 0110-giac-2.js |
| formRemember | 6505 | 19 | — | 0110-giac-2.js |
| keepDraft | 6527 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6532 | 5 | — | 0110-giac-2.js |
| formStep | 6538 | 14 | — | 0110-giac-2.js |
| formClear | 6552 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6563 | 23 | — | 0110-giac-2.js |
| matrixCells | 6587 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6597 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6610 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6627 | 11 | — | 0110-giac-2.js |
| pasteValue | 6640 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6648 | 10 | — | 0110-giac-2.js |
| pastedValues | 6659 | 12 | — | 0110-giac-2.js |
| pasteText | 6673 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6679 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6746 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6755 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6784 | 27 | — | 0110-giac-2.js |
| parseBlock | 6811 | 17 | — | 0110-giac-2.js |
| formPaste | 6828 | 42 | — | 0110-giac-2.js |
| splitTop | 6872 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6883 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6926 | 9 | — | 0110-giac-2.js |
| hasX | 6941 | 1 | — | 0110-giac-2.js |
| r6 | 6942 | 1 | — | 0110-giac-2.js |
| eqVars | 6943 | 4 | — | 0110-giac-2.js |
| formGraphable | 6947 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6967 | 12 | — | 0110-giac-2.js |
| around | 6979 | 1 | — | 0110-giac-2.js |
| pairText | 6980 | 1 | — | 0110-giac-2.js |
| formGraph | 6981 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7065 | 11 | — | 0120-giac-3.js |
| plotSystem | 7077 | 15 | — | 0120-giac-3.js |
| matrixRows | 7103 | 15 | — | 0120-giac-3.js |
| graphRoute | 7118 | 32 | — | 0120-giac-3.js |
| graphOf | 7150 | 23 | — | 0120-giac-3.js |
| graphLabel | 7174 | 2 | — | 0120-giac-3.js |
| plottable | 7181 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7190 | 1 | — | 0120-giac-3.js |
| beforeClose | 7192 | 4 | — | 0120-giac-3.js |
| selectBox | 7198 | 17 | — | 0120-giac-3.js |
| firstPart | 7217 | 1 | — | 0120-giac-3.js |
| referenceParts | 7231 | 1 | — | 0120-giac-3.js |
| referenceText | 7232 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7233 | 1 | — | 0120-giac-3.js |
| lineRefs | 7235 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7236 | 20 | — | 0120-giac-3.js |
| resolveRefs | 7263 | 20 | — | 0120-giac-3.js |
| putAns | 7286 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7297 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7299 | 1 | — | 0120-giac-3.js |
| rowValue | 7330 | 8 | — | 0120-giac-3.js |
| insertText | 7341 | 1 | — | 0120-giac-3.js |
| wrapValue | 7342 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7345 | 7 | — | 0120-giac-3.js |
| roundHowText | 7353 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7359 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7365 | 1 | — | 0120-giac-3.js |
| sureZeros | 7370 | 5 | — | 0120-giac-3.js |
| farFrom | 7376 | 8 | — | 0120-giac-3.js |
| halfUlp | 7385 | 1 | — | 0120-giac-3.js |
| keptValue | 7393 | 7 | — | 0120-giac-3.js |
| applyUnc | 7402 | 1 | — | 0120-giac-3.js |
| settlePM | 7407 | 1 | — | 0120-giac-3.js |
| settleUnc | 7412 | 22 | — | 0120-giac-3.js |
| pmRight | 7451 | 1 | — | 0120-giac-3.js |
| lossKind | 7452 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7467 | 1 | — | 0120-giac-3.js |
| lossFound | 7470 | 18 | — | 0120-giac-3.js |
| settleLoss | 7490 | 34 | — | 0120-giac-3.js |
| lossPreview | 7526 | 6 | — | 0120-giac-3.js |
| decParts | 7534 | 1 | — | 0120-giac-3.js |
| sigDigits | 7536 | 1 | — | 0120-giac-3.js |
| roundSig | 7538 | 1 | — | 0120-giac-3.js |
| decAgree | 7540 | 1 | — | 0120-giac-3.js |
| curPrecision | 7542 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7546 | 1 | — | 0120-giac-3.js |
| ansBack | 7562 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7580 | 1 | — | 0120-giac-3.js |
| bigGet | 7586 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7589 | 1 | — | 0120-giac-3.js |
| bigTried | 7590 | 1 | — | 0120-giac-3.js |
| hpGet | 7591 | 1 | — | 0120-giac-3.js |
| selUnc | 7595 | 5 | — | 0120-giac-3.js |
| lineUsable | 7601 | 1 | — | 0120-giac-3.js |
| refApprox | 7603 | 6 | — | 0120-giac-3.js |
| refineRefs | 7613 | 36 | — | 0120-giac-3.js |
| askExact | 7655 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7663 | 10 | — | 0120-giac-3.js |
| knowSure | 7675 | 26 | — | 0120-giac-3.js |
| sureRefs | 7702 | 1 | — | 0120-giac-3.js |
| lineAgain | 7708 | 1 | — | 0120-giac-3.js |
| ungrouped | 7709 | 1 | — | 0120-giac-3.js |
| bigExact | 7710 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7751 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7763 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7769 | 4 | — | 0120-giac-3.js |
| insertResult | 7774 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7812 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7821 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7823 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7829 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7830 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7838 | 1 | — | 0120-giac-3.js |
| renderHistory | 7846 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7885 | 4 | — | 0120-giac-3.js |
| drawOlder | 7889 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7904 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7908 | 12 | — | 0120-giac-3.js |
| historyItem | 7921 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7984 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8010 | 16 | — | 0120-giac-3.js |
| oneItems | 8032 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8033 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8034 | 11 | — | 0120-giac-3.js |
| oneLines | 8045 | 14 | — | 0120-giac-3.js |
| edgeFade | 8061 | 6 | — | 0120-giac-3.js |
| fadeSel | 8071 | 1 | — | 0120-giac-3.js |
| fadesIn | 8072 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8085 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8094 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8120 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8171 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8172 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8180 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8214 | 93 | — | 0120-giac-3.js |
| functionOfX | 8310 | 8 | — | 0120-giac-3.js |
| outerParens | 8319 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8338 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8397 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8407 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8417 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8430 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8434 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8446 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8448 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8461 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8464 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8484 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8490 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8491 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8498 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8528 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8529 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8533 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8551 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8669 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8716 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8902 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8964 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8996 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9017 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10131 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10145 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10148 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10154 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10155 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10172 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10176 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10177 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10189 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10199 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10261 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10301 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10430 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10472 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10479 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10480 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10492 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10493 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10494 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10495 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10501 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10527 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10535 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10601 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10643 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10652 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10661 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10670 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10680 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10694 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10710 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10715 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10727 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10728 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10730 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10733 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10739 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10751 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10752 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10754 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10761 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10779 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10790 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10795 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10809 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10824 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10838 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10839 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10888 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10890 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10933 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10951 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10959 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10980 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10981 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 10993 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11006 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11040 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11054 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11207 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11216 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11234 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11243 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11264 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11270 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11291 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11297 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11307 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11322 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11354 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11359 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11398 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11427 | 17 | — | 0150-a-line-of-the.js |
| panel | 11446 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11491 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11560 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11568 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11589 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11594 | 14 | — | 0160-examples.js |
| runStarter | 11608 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11618 | 1 | — | 0160-examples.js |
| useExample | 11760 | 5 | — | 0160-examples.js |
| openExamples | 11765 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11799 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11834 | 7 | — | 0170-catalogs.js |
| catName | 11878 | 1 | — | 0170-catalogs.js |
| openCatalog | 11997 | 73 | — | 0170-catalogs.js |
| catalogRow | 12070 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12104 | 11 | — | 0170-catalogs.js |
| useItem | 12115 | 5 | — | 0170-catalogs.js |
| unitText | 12157 | 5 | — | 0170-catalogs.js |
| loadSugData | 12162 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12169 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12197 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12213 | 15 | — | 0170-catalogs.js |
| unitsIn | 12230 | 14 | — | 0170-catalogs.js |
| unitNote | 12244 | 1 | — | 0170-catalogs.js |
| conversionChips | 12279 | 13 | — | 0170-catalogs.js |
| nameChips | 12294 | 40 | — | 0170-catalogs.js |
| unitCategory | 12335 | 4 | — | 0170-catalogs.js |
| showSuggest | 12339 | 11 | — | 0170-catalogs.js |
| applySuggest | 12351 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12372 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12414 | 62 | — | 0170-catalogs.js |
| argContext | 12481 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12499 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12535 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12563 | 1 | — | 0180-plot.js |
| topParts | 12565 | 12 | — | 0180-plot.js |
| topEquals | 12578 | 9 | — | 0180-plot.js |
| lineItems | 12590 | 28 | — | 0180-plot.js |
| equal2dKey | 12622 | 1 | — | 0180-plot.js |
| equal2dFor | 12623 | 9 | — | 0180-plot.js |
| plotItems | 12632 | 7 | — | 0180-plot.js |
| itemDefines | 12642 | 1 | — | 0180-plot.js |
| boxKind | 12657 | 1 | — | 0180-plot.js |
| tRange | 12659 | 1 | — | 0180-plot.js |
| sampleCurve | 12661 | 27 | — | 0180-plot.js |
| marchCells | 12690 | 48 | — | 0180-plot.js |
| gridAxis | 12738 | 1 | — | 0180-plot.js |
| computeImplicit | 12740 | 50 | — | 0180-plot.js |
| implicitWindow | 12791 | 8 | — | 0180-plot.js |
| shownExpr | 12802 | 1 | — | 0180-plot.js |
| setItems | 12803 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12843 | 1 | — | 0190-sliders.js |
| sliderLetters | 12845 | 10 | — | 0190-sliders.js |
| withSliders | 12856 | 7 | — | 0190-sliders.js |
| sliderOf | 12866 | 9 | — | 0190-sliders.js |
| sliderSet | 12875 | 5 | — | 0190-sliders.js |
| sliderValues | 12880 | 5 | — | 0190-sliders.js |
| sliderShown | 12885 | 1 | — | 0190-sliders.js |
| sliderBox | 12888 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13016 | 22 | — | 0190-sliders.js |
| sliderGif | 13040 | 39 | — | 0190-sliders.js |
| frameWithBand | 13080 | 12 | — | 0190-sliders.js |
| closedCurve | 13094 | 6 | — | 0190-sliders.js |
| selfCrossings | 13106 | 35 | — | 0190-sliders.js |
| crossesItself | 13141 | 38 | — | 0190-sliders.js |
| overlapShare | 13182 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13218 | 1 | — | 0190-sliders.js |
| curveValue | 13219 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13235 | 23 | — | 0190-sliders.js |
| computeCurves | 13258 | 12 | — | 0190-sliders.js |
| curvesBox | 13271 | 8 | — | 0190-sliders.js |
| drawCurves | 13279 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13299 | 10 | — | 0190-sliders.js |
| openPlot | 13309 | 207 | — | 0190-sliders.js |
| openPlotWith | 13524 | 30 | — | 0190-sliders.js |
| askEngine | 13559 | 4 | — | 0190-sliders.js |
| askNumber | 13568 | 4 | — | 0190-sliders.js |
| askText | 13574 | 1 | — | 0190-sliders.js |
| withoutC | 13578 | 8 | — | 0190-sliders.js |
| applyPending | 13587 | 45 | — | 0190-sliders.js |
| compute | 13632 | 98 | — | 0190-sliders.js |
| autoView | 13730 | 50 | — | 0190-sliders.js |
| ctlRoom | 13781 | 4 | — | 0190-sliders.js |
| withoutRoom | 13786 | 5 | — | 0190-sliders.js |
| gifRoom | 13792 | 5 | — | 0190-sliders.js |
| niceStep | 13797 | 6 | — | 0190-sliders.js |
| engineNum | 13804 | 3 | — | 0190-sliders.js |
| fmt | 13808 | 7 | — | 0190-sliders.js |
| gridValues | 13817 | 8 | — | 0190-sliders.js |
| viewOk | 13826 | 4 | — | 0190-sliders.js |
| draw | 13830 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13941 | 27 | — | 0190-sliders.js |
| shortValue | 13970 | 10 | — | 0190-sliders.js |
| zoom | 13980 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14011 | 134 | — | 0190-sliders.js |
| showPoint | 14145 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14171 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14219 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14220 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14225 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14241 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14245 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14246 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14261 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14290 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14300 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14321 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14373 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14377 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14378 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14380 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14384 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14395 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14406 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14416 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14442 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14458 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14479 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14493 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14512 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14530 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14532 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14545 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14572 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14574 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14579 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14592 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14600 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14602 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14622 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14645 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14651 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14658 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14677 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14708 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14720 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14733 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14735 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14740 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14746 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14747 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14749 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14750 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14757 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14768 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14796 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14864 | 62 | — | 0230-area.js |
| syncAreaBox | 14927 | 8 | — | 0230-area.js |
| setAreaOpen | 14937 | 11 | — | 0230-area.js |
| revToggled | 14950 | 11 | — | 0230-area.js |
| revFailed | 14969 | 6 | — | 0230-area.js |
| revLit | 14975 | 1 | — | 0230-area.js |
| revTo3d | 14976 | 25 | — | 0230-area.js |
| revHint | 15003 | 13 | — | 0230-area.js |
| revReady | 15018 | 7 | — | 0230-area.js |
| buildShapes | 15029 | 27 | — | 0230-area.js |
| buildShapes2d | 15056 | 1 | — | 0230-area.js |
| drawShape2d | 15059 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15071 | 23 | — | 0230-area.js |
| areaG | 15094 | 1 | — | 0230-area.js |
| areaTyped | 15098 | 1 | — | 0230-area.js |
| areaPairChanged | 15099 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15171 | 16 | — | 0230-area.js |
| findCrossings | 15191 | 35 | — | 0230-area.js |
| crossingsOver | 15229 | 12 | — | 0230-area.js |
| niceNumber | 15243 | 14 | — | 0230-area.js |
| short | 15257 | 1 | — | 0230-area.js |
| numberPart | 15259 | 4 | — | 0230-area.js |
| splitRoots | 15264 | 8 | — | 0230-area.js |
| computeArea | 15275 | 11 | — | 0230-area.js |
| areaNotDrawn | 15287 | 10 | — | 0230-area.js |
| areaKey | 15298 | 4 | — | 0230-area.js |
| showAreaMode | 15302 | 7 | — | 0230-area.js |
| setAreaMode | 15309 | 11 | — | 0230-area.js |
| revealArea | 15321 | 9 | — | 0230-area.js |
| computeAreaOnly | 15331 | 75 | — | 0230-area.js |
| seriesY | 15408 | 11 | — | 0230-area.js |
| drawArea | 15419 | 88 | — | 0230-area.js |
| fmtK | 15508 | 5 | — | 0230-area.js |
| revState | 15514 | 4 | — | 0230-area.js |
| revUndoable | 15518 | 12 | — | 0230-area.js |
| revRestore | 15530 | 7 | — | 0230-area.js |
| revOpen | 15538 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15557 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15558 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15560 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15565 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15577 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15580 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15595 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15629 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15636 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15644 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15665 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15675 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15679 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15734 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15736 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15874 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15901 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15983 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16127 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16159 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16172 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16188 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16189 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16191 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16203 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16216 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16223 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16227 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16238 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16444 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16461 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16626 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16644 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16647 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16671 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16691 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16698 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16723 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16736 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16802 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16915 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16950 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16963 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16993 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17015 | 1 | — | 0260-volume.js |
| shapeTo3d | 17017 | 7 | — | 0260-volume.js |
| buildVolume3d | 17024 | 143 | — | 0260-volume.js |
| volumeAuto | 17169 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17181 | 6 | — | 0260-volume.js |
| drawSphere | 17189 | 26 | — | 0260-volume.js |
| clearVolume | 17216 | 8 | — | 0260-volume.js |
| setVolumeShade | 17226 | 15 | — | 0260-volume.js |
| solidNow | 17249 | 7 | — | 0260-volume.js |
| showSolidValues | 17256 | 17 | — | 0260-volume.js |
| solidRefresh | 17274 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17279 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17286 | 30 | — | 0260-volume.js |
| volumeSetup | 17317 | 10 | — | 0260-volume.js |
| realRegion | 17337 | 10 | — | 0260-volume.js |
| findRealRegion | 17347 | 58 | — | 0260-volume.js |
| signChanges | 17406 | 9 | — | 0260-volume.js |
| polar | 17415 | 1 | — | 0260-volume.js |
| regionExpr | 17418 | 6 | — | 0260-volume.js |
| regionNumeric | 17426 | 10 | — | 0260-volume.js |
| regionDigits | 17437 | 1 | — | 0260-volume.js |
| regionExact | 17443 | 1 | — | 0260-volume.js |
| regionIntegral | 17446 | 9 | — | 0260-volume.js |
| aboutValue | 17456 | 1 | — | 0260-volume.js |
| computeVolume | 17459 | 32 | — | 0260-volume.js |
| encOffer | 17494 | 9 | — | 0260-volume.js |
| computeSurface | 17505 | 64 | — | 0260-volume.js |
| encD | 17592 | 1 | — | 0260-volume.js |
| encGrid | 17594 | 5 | — | 0260-volume.js |
| encParts | 17600 | 22 | — | 0260-volume.js |
| encEdge | 17624 | 14 | — | 0260-volume.js |
| nearSimples | 17639 | 12 | — | 0260-volume.js |
| nearSimple | 17651 | 1 | — | 0260-volume.js |
| shiftSq | 17653 | 1 | — | 0260-volume.js |
| encValues | 17655 | 1 | — | 0260-volume.js |
| encRound | 17657 | 39 | — | 0260-volume.js |
| encRect | 17698 | 33 | — | 0260-volume.js |
| encSum | 17733 | 28 | — | 0260-volume.js |
| encNumeric | 17763 | 6 | — | 0260-volume.js |
| encText | 17770 | 12 | — | 0260-volume.js |
| encExpr | 17784 | 13 | — | 0260-volume.js |
| encIntegral | 17799 | 20 | — | 0260-volume.js |
| encRegion | 17822 | 34 | — | 0260-volume.js |
| computeEnclosed | 17857 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17947 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17948 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17961 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17973 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17994 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17996 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18096 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18169 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18186 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18186 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18188 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18195 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18210 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18218 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18224 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18258 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18268 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18280 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18364 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18370 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18379 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18451 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18453 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18462 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18487 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18518 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18584 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18604 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18617 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18628 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18629 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18635 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18685 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18686 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18692 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18716 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18725 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18756 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18763 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18766 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18773 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18791 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18795 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18819 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18826 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18831 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18832 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19016 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19029 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19079 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19087 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19103 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19137 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19155 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19156 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19163 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19169 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19181 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19186 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19201 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19220 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19241 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19291 | 10 | — | 0290-3d-plot-1.js |
| labText | 19302 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19305 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19306 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19317 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19332 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19337 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19356 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19371 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19400 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19402 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19404 | 1 | — | 0290-3d-plot-1.js |
| digits | 19406 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19416 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19420 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19427 | 29 | — | 0290-3d-plot-1.js |
| digText | 19457 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19466 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19468 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19470 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19474 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19486 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19566 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19575 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19591 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19598 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19771 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19798 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19827 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19848 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19860 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19873 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19886 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19944 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19947 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19976 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20054 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20085 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20126 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20171 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20178 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20184 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20193 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20198 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20204 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20205 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20206 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20210 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20211 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20212 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20220 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20272 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20296 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20353 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20383 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20414 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20438 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20445 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20500 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20507 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20718 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20737 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20780 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20783 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20784 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20786 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20790 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20796 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20911 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20960 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20980 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21115 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21128 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21185 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21306 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21471 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21514 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21714 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21735 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21737 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21748 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21767 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21798 | 1 | — | 0310-3d-plot-3.js |
| pp | 21800 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21803 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21810 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21820 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21827 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21865 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21905 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21913 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21920 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21950 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21952 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21959 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21976 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21990 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22065 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22180 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22250 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22279 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22332 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22357 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22416 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22428 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22680 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22684 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23467 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23480 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23501 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23532 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23752 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23753 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23755 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23764 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23765 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23767 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23770 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23771 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23777 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23788 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23789 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23802 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23835 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23849 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23869 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23892 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23916 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23937 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23952 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23972 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23998 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24008 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24032 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24045 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24071 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24608 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24614 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24616 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24635 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24693 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24697 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24703 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24711 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24723 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24927 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24930 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24933 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24934 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24935 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24961 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24968 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24980 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24989 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25009 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25032 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25038 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25042 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25061 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25099 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25143 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25177 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25179 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25180 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25186 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25188 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25200 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25213 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25225 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25236 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25255 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25268 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25290 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25297 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25309 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25314 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25359 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25387 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25402 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25439 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25507 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25727 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25752 | 14 | — | 0380-user-definitions.js |
| noteNames | 25767 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25783 | 27 | — | 0380-user-definitions.js |
| renameDef | 25814 | 9 | — | 0380-user-definitions.js |
| defsNow | 25824 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25830 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25846 | 1 | — | 0380-user-definitions.js |
| openDefs | 25847 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 25991 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25999 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26018 | 9 | — | 0390-exchange-rates.js |
| openRates | 26027 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26061 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26071 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26072 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26081 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26092 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26102 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26146 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26167 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26179 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26192 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26205 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26206 | 28 | — | 0400-history-search-selection.js |
| selKey | 26239 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26240 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26264 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26289 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26297 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26326 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26334 | 12 | — | 0400-history-search-selection.js |
| selMore | 26346 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26419 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26424 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26436 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26437 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26453 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26462 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26487 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26512 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26526 | 7 | — | 0410-memory-keys.js |
| showMemory | 26533 | 9 | — | 0410-memory-keys.js |
| memOp | 26548 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26565 | 3 | — | 0410-memory-keys.js |
| memAdd | 26568 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26619 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26636 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26646 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26652 | 5 | — | 0420-what-is-new.js |
| closeNews | 26659 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26660 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26705 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26728 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26729 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26732 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26743 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26745 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26774 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26784 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26789 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26798 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26848 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26850 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26866 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26875 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26884 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26902 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26924 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26942 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26951 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26968 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26971 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26977 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26986 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26996 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27007 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27031 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27052 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27053 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27067 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27073 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27079 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27094 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27198 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27205 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27233 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27239 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27248 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27255 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27263 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27265 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27271 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27276 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27281 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27282 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27283 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27292 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27297 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27308 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27315 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27339 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27342 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27359 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27390 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27397 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27400 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27403 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27407 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27418 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27437 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27656 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27674 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27676 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27684 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27687 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27696 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27703 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27710 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27738 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27739 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27743 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27755 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27769 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27831 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27864 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 27952 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27965 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27998 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28062 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28064 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28102 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28109 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28112 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28118 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28127 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28128 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28133 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28146 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28150 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28151 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28155 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28214 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28224 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28234 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28332 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28406 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28455 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28529 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28569 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28575 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28633 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28640 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28642 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28662 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28663 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28664 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28666 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28669 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28670 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28716 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28731 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28735 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28741 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28747 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28793 | 1 | — | 0450-conversion.js |
| fuelFrom | 28794 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28797 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28816 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28818 | 5 | — | 0460-statistics-1.js |
| statNum | 28824 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28839 | 5 | — | 0460-statistics-1.js |
| statVal | 28848 | 4 | — | 0460-statistics-1.js |
| statPlain | 28860 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28871 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28883 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28895 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28908 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28915 | 4 | — | 0460-statistics-1.js |
| statMedian | 28925 | 1 | — | 0460-statistics-1.js |
| statSum | 28929 | 5 | — | 0460-statistics-1.js |
| statOne | 28935 | 17 | — | 0460-statistics-1.js |
| allSame | 28955 | 1 | — | 0460-statistics-1.js |
| statLine | 28958 | 17 | — | 0460-statistics-1.js |
| statR2 | 28977 | 10 | — | 0460-statistics-1.js |
| statModels | 28988 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29107 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29117 | 14 | — | 0460-statistics-1.js |
| slipKey | 29159 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29161 | 155 | — | 0460-statistics-1.js |
| importDecode | 29331 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29348 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29369 | 7 | — | 0460-statistics-1.js |
| importParse | 29377 | 33 | — | 0460-statistics-1.js |
| importFailText | 29410 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29421 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29436 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29511 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29535 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29541 | 2 | — | 0460-statistics-1.js |
| noteWord | 29545 | 1 | — | 0460-statistics-1.js |
| noteUses | 29547 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29561 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30232 | 9 | — | 0460-statistics-1.js |
| DISTS | 30242 | 7 | — | 0460-statistics-1.js |
| distCheck | 30251 | 7 | — | 0460-statistics-1.js |
| distPdf | 30259 | 14 | — | 0460-statistics-1.js |
| distMoments | 30294 | 7 | — | 0470-statistics-2.js |
| distRange | 30301 | 8 | — | 0470-statistics-2.js |
| distExpr | 30315 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30332 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30375 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30403 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30419 | 8 | — | 0470-statistics-2.js |
| tickNum | 30427 | 1 | — | 0470-statistics-2.js |
| binStep | 30431 | 10 | — | 0470-statistics-2.js |
| statPoly | 30442 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30463 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30465 | 1 | — | 0470-statistics-2.js |
| statsNow | 30471 | 1 | — | 0470-statistics-2.js |
| statsWith | 30478 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30490 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30513 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30527 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31265 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31652 | 1 | — | 0480-tools-1.js |
| toolMatches | 31653 | 6 | — | 0480-tools-1.js |
| toolTexts | 31664 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31677 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31686 | 4 | — | 0480-tools-1.js |
| toolMoment | 31695 | 1 | — | 0480-tools-1.js |
| toolCopy | 31696 | 1 | — | 0480-tools-1.js |
| toolKeep | 31697 | 1 | — | 0480-tools-1.js |
| toolMemo | 31699 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31700 | 1 | — | 0480-tools-1.js |
| itApi | 31701 | 8 | — | 0480-tools-1.js |
| loadCAD | 31710 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31716 | 4 | — | 0480-tools-1.js |
| cadApi | 31720 | 12 | — | 0480-tools-1.js |
| openCAD | 31732 | 4 | — | 0480-tools-1.js |
| pickCad | 31738 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31763 | 8 | — | 0480-tools-1.js |
| cadArrived | 31771 | 26 | — | 0480-tools-1.js |
| loadAR | 31798 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31801 | 4 | — | 0480-tools-1.js |
| arApi | 31807 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31814 | 3 | — | 0480-tools-1.js |
| loadTech | 31820 | 4 | — | 0480-tools-1.js |
| jsonOf | 31824 | 1 | — | 0480-tools-1.js |
| techApi | 31825 | 23 | — | 0480-tools-1.js |
| openTech | 31848 | 3 | — | 0480-tools-1.js |
| addToolLine | 31853 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31867 | 1 | — | 0480-tools-1.js |
| itKindOf | 31872 | 15 | — | 0480-tools-1.js |
| itWork | 31887 | 4 | — | 0480-tools-1.js |
| itPreview | 31892 | 8 | — | 0480-tools-1.js |
| itCommit | 31901 | 8 | — | 0480-tools-1.js |
| updateItBand | 31912 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31928 | 3 | — | 0480-tools-1.js |
| useTool | 31931 | 11 | — | 0480-tools-1.js |
| toolRow | 31942 | 5 | — | 0480-tools-1.js |
| openTools | 31947 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32013 | 2 | — | 0480-tools-1.js |
| PV | 32016 | 23 | — | 0480-tools-1.js |
| PHYS | 32041 | 144 | — | 0480-tools-1.js |
| sigDigits | 32186 | 8 | — | 0480-tools-1.js |
| sigRound | 32196 | 13 | — | 0480-tools-1.js |
| unitShow | 32210 | 1 | — | 0480-tools-1.js |
| supNum | 32211 | 1 | — | 0480-tools-1.js |
| unitDim | 32214 | 8 | — | 0480-tools-1.js |
| physValue | 32224 | 15 | — | 0480-tools-1.js |
| physParse | 32240 | 6 | — | 0480-tools-1.js |
| physSolve | 32247 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32288 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32489 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32490 | 1 | — | 0480-tools-1.js |
| prRng | 32493 | 5 | — | 0480-tools-1.js |
| prGcd | 32498 | 1 | — | 0480-tools-1.js |
| prQ | 32499 | 1 | — | 0480-tools-1.js |
| prQtext | 32500 | 1 | — | 0480-tools-1.js |
| prPoly | 32503 | 9 | — | 0480-tools-1.js |
| prMake | 32513 | 75 | — | 0480-tools-1.js |
| prSteps | 32589 | 1 | — | 0480-tools-1.js |
| prAsk | 32590 | 6 | — | 0480-tools-1.js |
| prAnswer | 32597 | 8 | — | 0480-tools-1.js |
| prParts | 32606 | 7 | — | 0480-tools-1.js |
| prJudge | 32614 | 23 | — | 0480-tools-1.js |
| prHint | 32638 | 11 | — | 0480-tools-1.js |
| prRedo | 32649 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32650 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32651 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32655 | 2 | — | 0480-tools-1.js |
| prIsIT | 32657 | 1 | — | 0480-tools-1.js |
| prSub | 32658 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32659 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32660 | 76 | — | 0480-tools-1.js |
| prAskIT | 32736 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32762 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32774 | 18 | — | 0480-tools-1.js |
| prHintIT | 32793 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32821 | 32 | — | 0480-tools-1.js |
| itGoName | 32969 | 6 | — | 0490-tools-2.js |
| itGo | 32975 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32980 | 23 | — | 0490-tools-2.js |
| openITIndex | 33003 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33017 | 13 | — | 0490-tools-2.js |
| prPrint | 33030 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33040 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33150 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33234 | 1 | — | 0490-tools-2.js |
| cardOf | 33243 | 1 | — | 0490-tools-2.js |
| levelName | 33244 | 1 | — | 0490-tools-2.js |
| openLearn | 33245 | 30 | — | 0490-tools-2.js |
| cardGraph | 33276 | 34 | — | 0490-tools-2.js |
| cardExample | 33314 | 18 | — | 0490-tools-2.js |
| cardSection | 33332 | 1 | — | 0490-tools-2.js |
| symLearned | 33349 | 1 | — | 0490-tools-2.js |
| symDictInto | 33350 | 26 | — | 0490-tools-2.js |
| symExample | 33380 | 7 | — | 0490-tools-2.js |
| symSlider | 33388 | 25 | — | 0490-tools-2.js |
| openSymCard | 33414 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33441 | 33 | — | 0490-tools-2.js |
| openCard | 33475 | 34 | — | 0490-tools-2.js |
| autoArgs | 33510 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33520 | 27 | — | 0490-tools-2.js |
| keyWhere | 33551 | 8 | — | 0490-tools-2.js |
| howShown | 33559 | 1 | — | 0490-tools-2.js |
| howGo | 33560 | 1 | — | 0490-tools-2.js |
| howRow | 33561 | 9 | — | 0490-tools-2.js |
| cardForLine | 33571 | 24 | — | 0490-tools-2.js |
| cardKeys | 33596 | 1 | — | 0490-tools-2.js |
| cardHow | 33601 | 7 | — | 0490-tools-2.js |
| lsE | 33609 | 1 | — | 0490-tools-2.js |
| lsS | 33610 | 1 | — | 0490-tools-2.js |
| ownText | 33612 | 1 | — | 0490-tools-2.js |
| lessonFill | 33623 | 10 | — | 0490-tools-2.js |
| prHow | 33635 | 1 | — | 0490-tools-2.js |
| unitSheet | 33638 | 10 | — | 0490-tools-2.js |
| newestLine | 33651 | 1 | — | 0490-tools-2.js |
| openToolId | 33652 | 1 | — | 0490-tools-2.js |
| open3dTry | 33653 | 7 | — | 0490-tools-2.js |
| needLine | 33660 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33661 | 36 | — | 0490-tools-2.js |
| openAppCard | 33697 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33716 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33721 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33729 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33741 | 8 | — | 0500-lists.js |
| openLists | 33749 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33759 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33826 | 2 | — | 0510-result-actions.js |
| copyActs | 33828 | 1 | — | 0510-result-actions.js |
| valueSheet | 33829 | 6 | — | 0510-result-actions.js |
| resultSheet | 33843 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33856 | 7 | — | 0510-result-actions.js |
| keepResult | 33870 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34043 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34248 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34285 | 11 | — | 0520-settings.js |
| fitBar | 34302 | 8 | — | 0520-settings.js |
| fitEntry | 34320 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34336 | 10 | — | 0520-settings.js |
| precisionSheet | 34347 | 14 | — | 0520-settings.js |
| cycle | 34361 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34387 | 5 | — | 0530-about.js |
| shareApp | 34393 | 6 | — | 0530-about.js |
| sendFeedback | 34401 | 9 | — | 0530-about.js |
| openAbout | 34410 | 51 | — | 0530-about.js |
| loadLicenses | 34462 | 10 | — | 0530-about.js |
| openLicenses | 34472 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34502 | 1 | — | 0540-pro.js |
| proPrompt | 34508 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34545 | 5 | — | 0540-pro.js |
| openTerms | 34553 | 1 | — | 0540-pro.js |
| cautionLine | 34559 | 4 | — | 0540-pro.js |
| joinSentences | 34564 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34569 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34581 | 1 | — | 0540-pro.js |
| PRO_LINE | 34583 | 24 | — | 0540-pro.js |
| PRO_INFO | 34608 | 32 | — | 0540-pro.js |
| proFeatures | 34644 | 7 | — | 0540-pro.js |
| proIco | 34674 | 6 | — | 0540-pro.js |
| freeFeatures | 34681 | 6 | — | 0540-pro.js |
| openPro | 34687 | 7 | — | 0540-pro.js |
| proStrip | 34698 | 18 | — | 0540-pro.js |
| fillPro | 34716 | 78 | — | 0540-pro.js |
| buyPro | 34794 | 4 | — | 0540-pro.js |
| restorePro | 34798 | 5 | — | 0540-pro.js |
| proChanged | 34804 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34820 | 30 | — | 0550-export.js |
| plainNumber | 34855 | 4 | — | 0550-export.js |
| clearHistImport | 34867 | 4 | histImport | 0550-export.js |
| importHistory | 34871 | 6 | histImport | 0550-export.js |
| csvContext | 34892 | 6 | — | 0550-export.js |
| readContext | 34898 | 13 | — | 0550-export.js |
| mapSnapshot | 34911 | 1 | — | 0550-export.js |
| fitFormOk | 34916 | 1 | — | 0550-export.js |
| histArith | 34922 | 28 | — | 0550-export.js |
| histValueOk | 34950 | 1 | — | 0550-export.js |
| histDec | 34958 | 1 | — | 0550-export.js |
| histKindCell | 34966 | 1 | — | 0550-export.js |
| histValueCell | 34973 | 1 | — | 0550-export.js |
| histSolFits | 34976 | 9 | — | 0550-export.js |
| histValueFits | 34988 | 21 | — | 0550-export.js |
| histToolFromFile | 35013 | 15 | — | 0550-export.js |
| histKeyExpr | 35029 | 1 | — | 0550-export.js |
| histFromComma | 35031 | 7 | — | 0550-export.js |
| histFromFile | 35042 | 6 | — | 0550-export.js |
| histExprFromFile | 35051 | 4 | — | 0550-export.js |
| histMinute | 35057 | 1 | — | 0550-export.js |
| histFileSame | 35070 | 23 | — | 0550-export.js |
| histAnswerKey | 35096 | 6 | — | 0550-export.js |
| histSameLine | 35105 | 2 | — | 0550-export.js |
| renumberRead | 35111 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35126 | 6 | — | 0550-export.js |
| parseHistoryFile | 35133 | 91 | — | 0550-export.js |
| histCsvKey | 35249 | 1 | — | 0550-export.js |
| readHistoryFile | 35258 | 85 | histPinned | 0550-export.js |
| historyFileText | 35347 | 1 | — | 0550-export.js |
| exportHistory | 35350 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35381 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35386 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35394 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35404 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35410 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35419 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35437 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35467 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35490 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35497 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35532 | 7 | — | 0570-back-pause.js |
| resetKeys | 35543 | 5 | — | 0570-back-pause.js |
| resetSheet | 35548 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35573 | 12 | — | 0570-back-pause.js |
| undoReady | 35587 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35591 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35593 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35596 | 7 | — | 0570-back-pause.js |
| resetAll | 35603 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35633 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35642 | 23 | — | 0570-back-pause.js |
| defsOf | 35665 | 1 | — | 0570-back-pause.js |
| namesGone | 35667 | 10 | — | 0570-back-pause.js |
| putBackLater | 35680 | 7 | — | 0570-back-pause.js |
| lostSheet | 35689 | 10 | — | 0570-back-pause.js |
| resetUndo | 35699 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35760 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35769 | 4 | — | 0570-back-pause.js |
| plainObj | 35773 | 1 | — | 0570-back-pause.js |
| keptInner | 35775 | 1 | — | 0570-back-pause.js |
| nameOk | 35777 | 1 | — | 0570-back-pause.js |
| textOk | 35778 | 1 | — | 0570-back-pause.js |
| defVarOk | 35779 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35780 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35783 | 2 | — | 0570-back-pause.js |
| backupValue | 35786 | 57 | — | 0570-back-pause.js |
| backupCheck | 35846 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35895 | 4 | — | 0570-back-pause.js |
| utf8Size | 35920 | 10 | — | 0570-back-pause.js |
| megabytes | 35930 | 1 | — | 0570-back-pause.js |
| groupedInt | 35931 | 1 | — | 0570-back-pause.js |
| backupOver | 35933 | 35 | — | 0570-back-pause.js |
| backupData | 35969 | 24 | — | 0570-back-pause.js |
| backupExport | 35993 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36030 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36044 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36062 | 13 | — | 0570-back-pause.js |
| backupArrived | 36076 | 7 | — | 0570-back-pause.js |
| backupSheet | 36084 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36114 | 1 | — | 0570-back-pause.js |
| defineEach | 36116 | 12 | — | 0570-back-pause.js |
| backupApply | 36128 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36179 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36180 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36213 | 3 | — | 0580-boot.js |
| activeSkin | 36216 | 1 | — | 0580-boot.js |
| skinFace | 36218 | 6 | — | 0580-boot.js |
| openSettingAt | 36225 | 8 | — | 0580-boot.js |
| openThemes | 36234 | 5 | — | 0580-boot.js |
| closeSkinTip | 36244 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36245 | 21 | skinTip | 0580-boot.js |
| tellBars | 36269 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36279 | 7 | — | 0580-boot.js |
| addKeyHint | 36287 | 4 | — | 0580-boot.js |
| syncKeyHints | 36291 | 6 | — | 0580-boot.js |
| fitKeyHints | 36299 | 13 | — | 0580-boot.js |
| applyTheme | 36313 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36344 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36368 | 20 | — | 0580-boot.js |
| chooseLanguage | 36391 | 5 | — | 0580-boot.js |
| langAutoLabel | 36397 | 5 | — | 0580-boot.js |
| langAutoNote | 36402 | 1 | — | 0580-boot.js |
| setLanguage | 36403 | 25 | — | 0580-boot.js |
| boot | 36452 | 28 | — | 0580-boot.js |
| startupMark | 36485 | 8 | — | 0580-boot.js |
| startEngine | 36493 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
