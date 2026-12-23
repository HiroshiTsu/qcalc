# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,688、ページの関数の一番上の関数 1,622、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22796 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30683 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29714 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24183 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5065 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22540 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25619 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27580 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13417 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34204 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16350 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24835 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21626 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32453 | 189 | tools | 0480-tools-1.js |
| openWhole | 8805 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18944 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31421 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20619 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19710 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16573 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21418 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29314 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11156 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32197 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16093 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17136 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25972 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4541 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15845 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14120 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11319 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1752 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2744 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27814 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1618 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10535 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1759 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2249 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2485 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26142 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7934 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2709 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26270 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29587 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1756 | 47 | 2 | keepLine, releaseKept |
| histSel | 1734 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1761 | 7 | 2 | liveCell, liveCellOff |
| page | 2043 | 7 | 2 | setPage, settingsChanged |
| sugData | 12242 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1736 | 5 | 2 | memAdd, memOp |
| backupTip | 36316 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1734 | 4 | 2 | closeNews, showNews |
| fromBand | 1762 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5031 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5031 | 3 | 2 | commit, commitWork |
| skinTip | 36381 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1734 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1761 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1832 | 2 | 2 | autoFold, foldKeys |
| refitT | 805 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 886 | 1 | 2 | openSettings, saveSettings |
| livePending | 1760 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5031 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11696 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12242 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35025 | 1 | 2 | clearHistImport, importHistory |
| S | 854 | 81 | 1 | openSettings |
| NF | 925 | 44 | 1 | applyNumFmt |
| commaMode | 925 | 34 | 1 | applyNumFmt |
| engineReady | 3318 | 11 | 1 | startEngine |
| ansNos | 1635 | 9 | 1 | setAnsNos |
| PRO | 1184 | 6 | 1 | proChanged |
| keysFolded | 2293 | 6 | 1 | foldKeys |
| dualKeys | 2249 | 5 | 1 | applyDualKeys |
| histTouching | 1775 | 4 | 1 | histTouchEnd |
| rpnKeys | 2202 | 4 | 1 | buildKeypad |
| digitsSeen | 27018 | 4 | 1 | digitsMark |
| histReveal | 1765 | 3 | 1 | revealHistLine |
| pinch | 1892 | 3 | 1 | bindPinch |
| engineName | 34538 | 3 | 1 | startEngine |
| toastTimer | 350 | 2 | 1 | toast |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1760 | 2 | 1 | showPreview |
| progEl | 2421 | 2 | 1 | progBand |
| previewTimer | 3318 | 2 | 1 | exprChanged |
| busyTimer | 5031 | 2 | 1 | commitWork |
| flashTimer | 5348 | 2 | 1 | flashRecorded |
| heldTimer | 381 | 1 | 1 | heldNote |
| fitScales | 805 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 335 | 1 | — | 0020-helpers.js |
| trf | 338 | 1 | — | 0020-helpers.js |
| debounce | 343 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| own | 348 | 1 | — | 0020-helpers.js |
| toast | 353 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 382 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 387 | 4 | — | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 783 | 1 | — | 0040-settings.js |
| clampText | 784 | 1 | — | 0040-settings.js |
| textFactor | 785 | 1 | — | 0040-settings.js |
| textScale | 786 | 1 | — | 0040-settings.js |
| histScale | 787 | 1 | — | 0040-settings.js |
| wrapMode | 795 | 1 | — | 0040-settings.js |
| wrapChars | 796 | 1 | — | 0040-settings.js |
| applyWrap | 797 | 5 | — | 0040-settings.js |
| applyTextSize | 806 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 822 | 5 | refitT | 0040-settings.js |
| setTextFactor | 829 | 8 | — | 0040-settings.js |
| saveSettings | 887 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 907 | 4 | — | 0050-number-format.js |
| localeFormat | 914 | 11 | — | 0050-number-format.js |
| groupLike | 932 | 14 | — | 0050-number-format.js |
| applyNumFmt | 947 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 979 | 14 | — | 0050-number-format.js |
| isDigit | 993 | 1 | — | 0050-number-format.js |
| ungroupDots | 999 | 5 | — | 0050-number-format.js |
| toInternal | 1004 | 10 | — | 0050-number-format.js |
| basedPoint | 1015 | 1 | — | 0050-number-format.js |
| toDisplay | 1018 | 1 | — | 0050-number-format.js |
| answerDisplay | 1020 | 1 | — | 0050-number-format.js |
| withSigns | 1021 | 9 | — | 0050-number-format.js |
| mathSource | 1047 | 13 | — | 0050-number-format.js |
| commaMath | 1061 | 17 | — | 0050-number-format.js |
| decSign | 1079 | 1 | — | 0050-number-format.js |
| digitSpaces | 1091 | 23 | — | 0050-number-format.js |
| groupedRun | 1117 | 11 | — | 0050-number-format.js |
| barsProblem | 1131 | 5 | — | 0050-number-format.js |
| formatProblem | 1137 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1185 | 8 | — | 0060-pro.js |
| proOffered | 1193 | 1 | — | 0060-pro.js |
| hasPro | 1194 | 1 | — | 0060-pro.js |
| proGate | 1265 | 6 | — | 0060-pro.js |
| maxPrecision | 1271 | 1 | — | 0060-pro.js |
| try3dLeft | 1281 | 4 | — | 0060-pro.js |
| can3d | 1285 | 1 | — | 0060-pro.js |
| may3d | 1287 | 1 | — | 0060-pro.js |
| open3dOk | 1289 | 6 | — | 0060-pro.js |
| startTry3d | 1295 | 6 | — | 0060-pro.js |
| endTry3d | 1302 | 7 | — | 0060-pro.js |
| showTry3d | 1309 | 1 | — | 0060-pro.js |
| trycadLeft | 1314 | 1 | — | 0060-pro.js |
| trycadMark | 1318 | 1 | — | 0060-pro.js |
| trycadWasOn | 1319 | 1 | — | 0060-pro.js |
| cadOk | 1320 | 12 | — | 0060-pro.js |
| endTrycad | 1332 | 6 | — | 0060-pro.js |
| left3d | 1340 | 6 | — | 0060-pro.js |
| reviewApi | 1370 | 4 | — | 0060-pro.js |
| reviewRec | 1374 | 1 | — | 0060-pro.js |
| installTime | 1382 | 6 | — | 0060-pro.js |
| reviewWhy | 1389 | 22 | — | 0060-pro.js |
| reviewMoment | 1412 | 6 | — | 0060-pro.js |
| askReview | 1418 | 6 | — | 0060-pro.js |
| reviewNote | 1424 | 1 | — | 0060-pro.js |
| noteUse | 1430 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1435 | 9 | — | 0060-pro.js |
| reviewDone | 1445 | 7 | — | 0060-pro.js |
| decimalsOnly | 1459 | 1 | — | 0060-pro.js |
| optsFor | 1460 | 4 | — | 0060-pro.js |
| addNotes | 1467 | 4 | — | 0060-pro.js |
| exactBeside | 1474 | 4 | — | 0060-pro.js |
| plainerForms | 1478 | 17 | — | 0060-pro.js |
| engineOpts | 1495 | 7 | — | 0060-pro.js |
| timeLimit | 1525 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1543 | 14 | — | 0070-history.js |
| histLineCheck | 1583 | 16 | — | 0070-history.js |
| validAnsNo | 1599 | 1 | — | 0070-history.js |
| histNoOf | 1617 | 1 | — | 0070-history.js |
| numberLines | 1620 | 6 | histNo | 0070-history.js |
| ansSkip | 1634 | 1 | — | 0070-history.js |
| setAnsNos | 1643 | 4 | ansNos | 0070-history.js |
| ansOf | 1649 | 13 | — | 0070-history.js |
| ansFollowHistory | 1664 | 13 | — | 0070-history.js |
| ansNowIndex | 1678 | 6 | — | 0070-history.js |
| ansNowAt | 1685 | 6 | — | 0070-history.js |
| toAsk | 1706 | 1 | — | 0070-history.js |
| askUses | 1707 | 16 | — | 0070-history.js |
| saveHistoryNow | 1724 | 1 | — | 0070-history.js |
| trimHistory | 1727 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1786 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1792 | 1 | — | 0080-elements-1.js |
| histUser | 1793 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1794 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1820 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1835 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1846 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1868 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1874 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1893 | 1 | — | 0080-elements-1.js |
| pinchApply | 1896 | 9 | — | 0080-elements-1.js |
| freezeLong | 1909 | 9 | — | 0080-elements-1.js |
| thawLong | 1918 | 1 | — | 0080-elements-1.js |
| bindPinch | 1919 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2029 | 1 | — | 0080-elements-1.js |
| makeKey | 2068 | 44 | — | 0080-elements-1.js |
| bindPress | 2115 | 26 | — | 0080-elements-1.js |
| openVarPop | 2144 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2158 | 1 | — | 0080-elements-1.js |
| symPage | 2162 | 23 | — | 0080-elements-1.js |
| symFields | 2186 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2203 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2251 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2274 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2275 | 12 | — | 0080-elements-1.js |
| foldKeys | 2294 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2310 | 35 | — | 0080-elements-1.js |
| setPage | 2345 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2358 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2371 | 9 | — | 0080-elements-1.js |
| progOn | 2391 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2392 | 4 | — | 0080-elements-1.js |
| progType | 2397 | 7 | — | 0080-elements-1.js |
| progInt | 2405 | 5 | — | 0080-elements-1.js |
| progParts | 2410 | 11 | — | 0080-elements-1.js |
| progBand | 2422 | 10 | progEl | 0080-elements-1.js |
| progSave | 2432 | 1 | — | 0080-elements-1.js |
| rpnClean | 2448 | 10 | — | 0080-elements-1.js |
| rpnItem | 2459 | 8 | — | 0080-elements-1.js |
| rpnLine | 2468 | 1 | — | 0080-elements-1.js |
| rpnFill | 2470 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2477 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2484 | 1 | — | 0080-elements-1.js |
| rpnSave | 2486 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2487 | 1 | — | 0080-elements-1.js |
| rpnKey | 2491 | 7 | — | 0080-elements-1.js |
| rpnArg | 2501 | 14 | — | 0080-elements-1.js |
| rpnWork | 2518 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2528 | 1 | — | 0080-elements-1.js |
| rpnTake | 2529 | 15 | — | 0080-elements-1.js |
| rpnOp | 2544 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2569 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2580 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2591 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2597 | 7 | — | 0080-elements-1.js |
| rpnShown | 2608 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2621 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2652 | 6 | — | 0080-elements-1.js |
| progRefresh | 2659 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2664 | 37 | — | 0080-elements-1.js |
| offerUndo | 2710 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2715 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2733 | 8 | — | 0080-elements-1.js |
| tgt | 2745 | 1 | — | 0080-elements-1.js |
| targetChanged | 2746 | 1 | — | 0080-elements-1.js |
| boxSelected | 2748 | 1 | — | 0080-elements-1.js |
| insert | 2749 | 32 | — | 0080-elements-1.js |
| naturalKey | 2786 | 17 | — | 0080-elements-1.js |
| naturalMove | 2805 | 11 | — | 0080-elements-1.js |
| mlOn | 2823 | 1 | — | 0080-elements-1.js |
| mlSetup | 2834 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2863 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2865 | 1 | — | 0080-elements-1.js |
| mlFromField | 2868 | 12 | — | 0080-elements-1.js |
| mlChanged | 2881 | 12 | — | 0080-elements-1.js |
| mlWords | 2894 | 5 | — | 0080-elements-1.js |
| mlTeX | 2904 | 15 | — | 0080-elements-1.js |
| mlInsert | 2920 | 11 | — | 0080-elements-1.js |
| mlAction | 2932 | 9 | — | 0080-elements-1.js |
| action | 2941 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3031 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3149 | 14 | — | 0080-elements-1.js |
| autosize | 3163 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3185 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3192 | 15 | — | 0080-elements-1.js |
| revealX | 3207 | 15 | — | 0080-elements-1.js |
| focusExpr | 3222 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3240 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3273 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3291 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3302 | 6 | — | 0090-elements-2.js |
| normalizeField | 3308 | 7 | — | 0090-elements-2.js |
| noteField | 3325 | 9 | — | 0090-elements-2.js |
| stepField | 3334 | 13 | — | 0090-elements-2.js |
| syncTyping | 3349 | 1 | — | 0090-elements-2.js |
| exprChanged | 3350 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3371 | 1 | — | 0090-elements-2.js |
| asRead | 3372 | 1 | — | 0090-elements-2.js |
| treeProblem | 3374 | 16 | — | 0090-elements-2.js |
| isOpen | 3391 | 1 | — | 0090-elements-2.js |
| updateMathView | 3395 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3425 | 8 | — | 0090-elements-2.js |
| mathMarks | 3436 | 9 | — | 0090-elements-2.js |
| naturalSource | 3448 | 8 | — | 0090-elements-2.js |
| revealAt | 3456 | 10 | — | 0090-elements-2.js |
| revealIn | 3467 | 5 | — | 0090-elements-2.js |
| inputNotes | 3504 | 74 | — | 0090-elements-2.js |
| withNotes | 3580 | 10 | — | 0090-elements-2.js |
| previewFor | 3592 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3617 | 9 | — | 0090-elements-2.js |
| previewRefs | 3629 | 9 | — | 0090-elements-2.js |
| runPreview | 3638 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3675 | 16 | — | 0090-elements-2.js |
| shownText | 3692 | 6 | — | 0090-elements-2.js |
| displayResult | 3698 | 6 | — | 0090-elements-2.js |
| copyResultText | 3706 | 5 | — | 0090-elements-2.js |
| latexOf | 3714 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3748 | 20 | — | 0090-elements-2.js |
| ungroupText | 3770 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3776 | 4 | — | 0090-elements-2.js |
| resultText | 3780 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3791 | 40 | — | 0090-elements-2.js |
| supText | 3844 | 1 | — | 0090-elements-2.js |
| topApprox | 3846 | 13 | — | 0090-elements-2.js |
| resultLines | 3860 | 7 | — | 0090-elements-2.js |
| hasUnits | 3868 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3874 | 7 | — | 0090-elements-2.js |
| numberNodes | 3884 | 41 | — | 0090-elements-2.js |
| plainInto | 3926 | 14 | — | 0090-elements-2.js |
| groupText | 3946 | 14 | — | 0090-elements-2.js |
| mathWords | 3964 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4028 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4059 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4096 | 7 | — | 0090-elements-2.js |
| showResult | 4103 | 20 | — | 0090-elements-2.js |
| showReply | 4123 | 1 | — | 0090-elements-2.js |
| fitLines | 4126 | 33 | — | 0090-elements-2.js |
| isMathWord | 4162 | 1 | — | 0090-elements-2.js |
| mathResult | 4165 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4305 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4306 | 6 | — | 0090-elements-2.js |
| localMessage | 4312 | 13 | — | 0090-elements-2.js |
| sayable | 4333 | 1 | — | 0090-elements-2.js |
| POLE | 4334 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4335 | 1 | — | 0090-elements-2.js |
| typedCall | 4337 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4341 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4352 | 1 | — | 0100-giac-1.js |
| casKind | 4356 | 4 | — | 0100-giac-1.js |
| lateReply | 4360 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4362 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4373 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4374 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4384 | 7 | — | 0100-giac-1.js |
| casHint | 4392 | 13 | — | 0100-giac-1.js |
| casLoad | 4408 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4412 | 9 | — | 0100-giac-1.js |
| casFailText | 4423 | 1 | — | 0100-giac-1.js |
| casPlain | 4430 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4431 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4436 | 6 | — | 0100-giac-1.js |
| casChecks | 4445 | 1 | — | 0100-giac-1.js |
| casSame | 4446 | 1 | — | 0100-giac-1.js |
| casClose | 4446 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4447 | 1 | — | 0100-giac-1.js |
| casCheck | 4447 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4454 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4484 | 21 | — | 0100-giac-1.js |
| casAngled | 4510 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4516 | 12 | — | 0100-giac-1.js |
| casSigned | 4531 | 9 | — | 0100-giac-1.js |
| casTry | 4541 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4687 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4710 | 64 | — | 0100-giac-1.js |
| whyNone | 4775 | 6 | — | 0100-giac-1.js |
| topArgs | 4782 | 10 | — | 0100-giac-1.js |
| orderNote | 4794 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4797 | 1 | — | 0100-giac-1.js |
| engineForm | 4798 | 1 | — | 0100-giac-1.js |
| exactAgain | 4809 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4820 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4858 | 15 | — | 0100-giac-1.js |
| quantityName | 4873 | 1 | — | 0100-giac-1.js |
| dimText | 4875 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4887 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4892 | 25 | — | 0100-giac-1.js |
| showPreview | 4925 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4937 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4938 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4939 | 36 | — | 0100-giac-1.js |
| inchHint | 4978 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4989 | 1 | — | 0100-giac-1.js |
| symbolNote | 4992 | 20 | — | 0100-giac-1.js |
| inchNote | 5012 | 11 | — | 0100-giac-1.js |
| cutMessage | 5024 | 6 | — | 0100-giac-1.js |
| commit | 5046 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5062 | 3 | — | 0100-giac-1.js |
| commitWork | 5065 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5342 | 1 | — | 0100-giac-1.js |
| keptStale | 5343 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5345 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5349 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5356 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5402 | 19 | — | 0100-giac-1.js |
| releaseKept | 5423 | 31 | kept | 0100-giac-1.js |
| keptCut | 5460 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5511 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5536 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5546 | 16 | — | 0100-giac-1.js |
| definitionMade | 5562 | 24 | — | 0100-giac-1.js |
| setInput | 5586 | 11 | — | 0100-giac-1.js |
| hasAns | 5603 | 1 | — | 0110-giac-2.js |
| ansResolved | 5604 | 14 | — | 0110-giac-2.js |
| ansAgain | 5623 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5647 | 7 | — | 0110-giac-2.js |
| announce | 5679 | 7 | — | 0110-giac-2.js |
| formBoxes | 5712 | 1 | — | 0110-giac-2.js |
| cfRow | 5714 | 1 | — | 0110-giac-2.js |
| cfCol | 5715 | 1 | — | 0110-giac-2.js |
| cfOp | 5716 | 1 | — | 0110-giac-2.js |
| cfBig | 5717 | 1 | — | 0110-giac-2.js |
| cfT | 5718 | 1 | — | 0110-giac-2.js |
| cfLbl | 5719 | 1 | — | 0110-giac-2.js |
| textWidth | 5819 | 1 | — | 0110-giac-2.js |
| cfTeX | 5821 | 1 | — | 0110-giac-2.js |
| renderTeX | 5822 | 4 | — | 0110-giac-2.js |
| scanBox | 5830 | 11 | — | 0110-giac-2.js |
| boxText | 5842 | 5 | — | 0110-giac-2.js |
| isName | 5847 | 1 | — | 0110-giac-2.js |
| asUnknown | 5850 | 5 | — | 0110-giac-2.js |
| formUnknown | 5858 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5860 | 9 | — | 0110-giac-2.js |
| formVar | 5870 | 5 | — | 0110-giac-2.js |
| formValue | 5875 | 10 | — | 0110-giac-2.js |
| eqNames | 5886 | 4 | — | 0110-giac-2.js |
| countEq | 5890 | 1 | — | 0110-giac-2.js |
| formProblems | 5892 | 36 | — | 0110-giac-2.js |
| formMissing | 5929 | 9 | — | 0110-giac-2.js |
| openForm | 5939 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6062 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6124 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6148 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6198 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6202 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6237 | 7 | — | 0110-giac-2.js |
| showCellPos | 6244 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6249 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6277 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6287 | 1 | — | 0110-giac-2.js |
| buildEquations | 6288 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6322 | 2 | — | 0110-giac-2.js |
| removeEquation | 6324 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6335 | 6 | — | 0110-giac-2.js |
| eqSide | 6342 | 5 | — | 0110-giac-2.js |
| solveExpr | 6347 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6361 | 4 | — | 0110-giac-2.js |
| closeForm | 6365 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6377 | 4 | — | 0110-giac-2.js |
| focusBox | 6384 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6393 | 11 | — | 0110-giac-2.js |
| formEnter | 6407 | 17 | — | 0110-giac-2.js |
| formChanged | 6424 | 68 | — | 0110-giac-2.js |
| revealResult | 6496 | 14 | — | 0110-giac-2.js |
| formInsert | 6511 | 17 | — | 0110-giac-2.js |
| formCalculate | 6528 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6561 | 8 | — | 0110-giac-2.js |
| formRestore | 6569 | 8 | — | 0110-giac-2.js |
| formRemember | 6578 | 19 | — | 0110-giac-2.js |
| keepDraft | 6600 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6605 | 5 | — | 0110-giac-2.js |
| formStep | 6611 | 14 | — | 0110-giac-2.js |
| formClear | 6625 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6636 | 23 | — | 0110-giac-2.js |
| matrixCells | 6660 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6670 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6683 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6700 | 11 | — | 0110-giac-2.js |
| pasteValue | 6713 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6721 | 10 | — | 0110-giac-2.js |
| pastedValues | 6732 | 12 | — | 0110-giac-2.js |
| pasteText | 6746 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6752 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6819 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6828 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6857 | 27 | — | 0110-giac-2.js |
| parseBlock | 6884 | 17 | — | 0110-giac-2.js |
| formPaste | 6901 | 42 | — | 0110-giac-2.js |
| splitTop | 6945 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6956 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6999 | 9 | — | 0110-giac-2.js |
| hasX | 7014 | 1 | — | 0110-giac-2.js |
| r6 | 7015 | 1 | — | 0110-giac-2.js |
| eqVars | 7016 | 4 | — | 0110-giac-2.js |
| formGraphable | 7020 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7040 | 12 | — | 0110-giac-2.js |
| around | 7052 | 1 | — | 0110-giac-2.js |
| pairText | 7053 | 1 | — | 0110-giac-2.js |
| formGraph | 7054 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7138 | 11 | — | 0120-giac-3.js |
| plotSystem | 7150 | 15 | — | 0120-giac-3.js |
| matrixRows | 7176 | 15 | — | 0120-giac-3.js |
| graphRoute | 7191 | 39 | — | 0120-giac-3.js |
| graphOf | 7230 | 23 | — | 0120-giac-3.js |
| graphLabel | 7254 | 2 | — | 0120-giac-3.js |
| plottable | 7261 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7270 | 1 | — | 0120-giac-3.js |
| beforeClose | 7272 | 4 | — | 0120-giac-3.js |
| selectBox | 7278 | 17 | — | 0120-giac-3.js |
| firstPart | 7297 | 1 | — | 0120-giac-3.js |
| referenceParts | 7311 | 1 | — | 0120-giac-3.js |
| referenceText | 7312 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7313 | 1 | — | 0120-giac-3.js |
| lineRefs | 7315 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7316 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7343 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7350 | 20 | — | 0120-giac-3.js |
| putAns | 7373 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7384 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7386 | 1 | — | 0120-giac-3.js |
| rowValue | 7417 | 8 | — | 0120-giac-3.js |
| insertText | 7428 | 1 | — | 0120-giac-3.js |
| wrapValue | 7429 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7432 | 7 | — | 0120-giac-3.js |
| roundHowText | 7440 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7446 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7452 | 1 | — | 0120-giac-3.js |
| sureZeros | 7457 | 5 | — | 0120-giac-3.js |
| farFrom | 7463 | 8 | — | 0120-giac-3.js |
| halfUlp | 7472 | 1 | — | 0120-giac-3.js |
| keptValue | 7480 | 7 | — | 0120-giac-3.js |
| applyUnc | 7489 | 1 | — | 0120-giac-3.js |
| settlePM | 7494 | 1 | — | 0120-giac-3.js |
| settleUnc | 7499 | 22 | — | 0120-giac-3.js |
| pmRight | 7538 | 1 | — | 0120-giac-3.js |
| lossKind | 7539 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7554 | 1 | — | 0120-giac-3.js |
| lossFound | 7558 | 18 | — | 0120-giac-3.js |
| settleLoss | 7578 | 35 | — | 0120-giac-3.js |
| lossPreview | 7615 | 6 | — | 0120-giac-3.js |
| decParts | 7623 | 1 | — | 0120-giac-3.js |
| sigDigits | 7625 | 1 | — | 0120-giac-3.js |
| roundSig | 7627 | 1 | — | 0120-giac-3.js |
| decAgree | 7629 | 1 | — | 0120-giac-3.js |
| curPrecision | 7631 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7635 | 1 | — | 0120-giac-3.js |
| ansBack | 7651 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7669 | 1 | — | 0120-giac-3.js |
| bigGet | 7675 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7678 | 1 | — | 0120-giac-3.js |
| bigTried | 7679 | 1 | — | 0120-giac-3.js |
| hpGet | 7680 | 1 | — | 0120-giac-3.js |
| selUnc | 7684 | 5 | — | 0120-giac-3.js |
| lineUsable | 7690 | 1 | — | 0120-giac-3.js |
| refApprox | 7692 | 6 | — | 0120-giac-3.js |
| refineRefs | 7702 | 36 | — | 0120-giac-3.js |
| askExact | 7744 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7752 | 10 | — | 0120-giac-3.js |
| knowSure | 7764 | 26 | — | 0120-giac-3.js |
| sureRefs | 7791 | 1 | — | 0120-giac-3.js |
| lineAgain | 7797 | 1 | — | 0120-giac-3.js |
| ungrouped | 7798 | 1 | — | 0120-giac-3.js |
| bigExact | 7799 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7840 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7852 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7858 | 4 | — | 0120-giac-3.js |
| insertResult | 7863 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7901 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7910 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7912 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7918 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7919 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7927 | 1 | — | 0120-giac-3.js |
| renderHistory | 7935 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7974 | 4 | — | 0120-giac-3.js |
| drawOlder | 7978 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7993 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7997 | 12 | — | 0120-giac-3.js |
| historyItem | 8010 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8073 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8099 | 16 | — | 0120-giac-3.js |
| oneItems | 8121 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8122 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8123 | 11 | — | 0120-giac-3.js |
| oneLines | 8134 | 14 | — | 0120-giac-3.js |
| edgeFade | 8150 | 6 | — | 0120-giac-3.js |
| fadeSel | 8160 | 1 | — | 0120-giac-3.js |
| fadesIn | 8161 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8174 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8183 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8209 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8260 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8261 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8269 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8303 | 93 | — | 0120-giac-3.js |
| functionOfX | 8399 | 8 | — | 0120-giac-3.js |
| outerParens | 8408 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8427 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8486 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8496 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8506 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8519 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8523 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8535 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8537 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8550 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8553 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8573 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8579 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8580 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8587 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8617 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8618 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8622 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8640 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8758 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8805 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8991 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9053 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9085 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9106 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10220 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10234 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10237 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10243 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10244 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10261 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10265 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10266 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10278 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10288 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10350 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10390 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10519 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10561 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10568 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10569 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10581 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10582 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10583 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10584 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10590 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10616 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10624 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10690 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10732 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10741 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10750 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10759 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10769 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10783 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10799 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10804 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10816 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10817 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10819 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10822 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10828 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10841 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10842 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10844 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10851 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10869 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10880 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10885 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10899 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10915 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10929 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10930 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10979 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10981 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11024 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11042 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11050 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11071 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11072 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11085 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11101 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11135 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11151 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11156 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11311 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11320 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11338 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11347 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11368 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11374 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11395 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11401 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11411 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11426 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11458 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11463 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11502 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11531 | 17 | — | 0150-a-line-of-the.js |
| panel | 11550 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11595 | 70 | — | 0150-a-line-of-the.js |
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
| loadCatalog | 11907 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 11945 | 7 | — | 0170-catalogs.js |
| catName | 11989 | 1 | — | 0170-catalogs.js |
| openCatalog | 12108 | 73 | — | 0170-catalogs.js |
| catalogRow | 12181 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12215 | 11 | — | 0170-catalogs.js |
| useItem | 12226 | 5 | — | 0170-catalogs.js |
| unitText | 12268 | 5 | — | 0170-catalogs.js |
| loadSugData | 12273 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12280 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12308 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12324 | 15 | — | 0170-catalogs.js |
| unitsIn | 12341 | 14 | — | 0170-catalogs.js |
| unitNote | 12355 | 1 | — | 0170-catalogs.js |
| conversionChips | 12390 | 13 | — | 0170-catalogs.js |
| nameChips | 12405 | 40 | — | 0170-catalogs.js |
| unitCategory | 12446 | 4 | — | 0170-catalogs.js |
| showSuggest | 12450 | 11 | — | 0170-catalogs.js |
| applySuggest | 12462 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12483 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12525 | 62 | — | 0170-catalogs.js |
| argContext | 12592 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12610 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12646 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12674 | 1 | — | 0180-plot.js |
| topParts | 12676 | 12 | — | 0180-plot.js |
| topEquals | 12689 | 9 | — | 0180-plot.js |
| polarText | 12699 | 1 | — | 0180-plot.js |
| lineItems | 12701 | 28 | — | 0180-plot.js |
| equal2dKey | 12733 | 1 | — | 0180-plot.js |
| equal2dFor | 12734 | 9 | — | 0180-plot.js |
| plotItems | 12743 | 7 | — | 0180-plot.js |
| itemDefines | 12753 | 1 | — | 0180-plot.js |
| boxKind | 12768 | 1 | — | 0180-plot.js |
| tRange | 12770 | 1 | — | 0180-plot.js |
| sampleCurve | 12772 | 27 | — | 0180-plot.js |
| marchCells | 12801 | 48 | — | 0180-plot.js |
| gridAxis | 12849 | 1 | — | 0180-plot.js |
| computeImplicit | 12851 | 50 | — | 0180-plot.js |
| implicitWindow | 12902 | 8 | — | 0180-plot.js |
| shownExpr | 12913 | 1 | — | 0180-plot.js |
| setItems | 12914 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12954 | 1 | — | 0190-sliders.js |
| sliderLetters | 12956 | 10 | — | 0190-sliders.js |
| withSliders | 12967 | 4 | — | 0190-sliders.js |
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
| engineNum | 13913 | 3 | — | 0190-sliders.js |
| fmt | 13917 | 7 | — | 0190-sliders.js |
| gridValues | 13926 | 8 | — | 0190-sliders.js |
| viewOk | 13935 | 4 | — | 0190-sliders.js |
| draw | 13939 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14050 | 27 | — | 0190-sliders.js |
| shortValue | 14079 | 10 | — | 0190-sliders.js |
| zoom | 14089 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14120 | 134 | — | 0190-sliders.js |
| showPoint | 14254 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14280 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14328 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14329 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14334 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14350 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14354 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14355 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14370 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14399 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14409 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14430 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14482 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14487 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14489 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14493 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14504 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14515 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14525 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14551 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14567 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14588 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14595 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14602 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14621 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14639 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14641 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14654 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14683 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14688 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14701 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14711 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14731 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14754 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14760 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14767 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14786 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14817 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14829 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14842 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14844 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14849 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14855 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14856 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14858 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14859 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14866 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14877 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14905 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14973 | 62 | — | 0230-area.js |
| syncAreaBox | 15036 | 8 | — | 0230-area.js |
| setAreaOpen | 15046 | 11 | — | 0230-area.js |
| revToggled | 15059 | 11 | — | 0230-area.js |
| revFailed | 15078 | 6 | — | 0230-area.js |
| revLit | 15084 | 1 | — | 0230-area.js |
| revTo3d | 15085 | 25 | — | 0230-area.js |
| revHint | 15112 | 13 | — | 0230-area.js |
| revReady | 15127 | 7 | — | 0230-area.js |
| buildShapes | 15138 | 27 | — | 0230-area.js |
| buildShapes2d | 15165 | 1 | — | 0230-area.js |
| drawShape2d | 15168 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15180 | 23 | — | 0230-area.js |
| areaG | 15203 | 1 | — | 0230-area.js |
| areaTyped | 15207 | 1 | — | 0230-area.js |
| areaPairChanged | 15208 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15280 | 16 | — | 0230-area.js |
| findCrossings | 15300 | 35 | — | 0230-area.js |
| crossingsOver | 15338 | 12 | — | 0230-area.js |
| niceNumber | 15352 | 14 | — | 0230-area.js |
| short | 15366 | 1 | — | 0230-area.js |
| numberPart | 15368 | 4 | — | 0230-area.js |
| splitRoots | 15373 | 8 | — | 0230-area.js |
| computeArea | 15384 | 11 | — | 0230-area.js |
| areaNotDrawn | 15396 | 10 | — | 0230-area.js |
| areaKey | 15407 | 4 | — | 0230-area.js |
| showAreaMode | 15411 | 7 | — | 0230-area.js |
| setAreaMode | 15418 | 11 | — | 0230-area.js |
| revealArea | 15430 | 9 | — | 0230-area.js |
| computeAreaOnly | 15440 | 75 | — | 0230-area.js |
| seriesY | 15517 | 11 | — | 0230-area.js |
| drawArea | 15528 | 88 | — | 0230-area.js |
| fmtK | 15617 | 5 | — | 0230-area.js |
| revState | 15623 | 4 | — | 0230-area.js |
| revUndoable | 15627 | 12 | — | 0230-area.js |
| revRestore | 15639 | 7 | — | 0230-area.js |
| revOpen | 15647 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15666 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15667 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15669 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15674 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15686 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15689 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15704 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15738 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15745 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15753 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15774 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15784 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15788 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15843 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15845 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15983 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16010 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16093 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16239 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16271 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16284 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16300 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16301 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16303 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16315 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16328 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16335 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16339 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16350 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16556 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16573 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16738 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16756 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16759 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16783 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16803 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16810 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16835 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16848 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16914 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17027 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17062 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17075 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17105 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17127 | 1 | — | 0260-volume.js |
| shapeTo3d | 17129 | 7 | — | 0260-volume.js |
| buildVolume3d | 17136 | 143 | — | 0260-volume.js |
| volumeAuto | 17281 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17293 | 6 | — | 0260-volume.js |
| drawSphere | 17301 | 26 | — | 0260-volume.js |
| clearVolume | 17328 | 8 | — | 0260-volume.js |
| setVolumeShade | 17338 | 15 | — | 0260-volume.js |
| solidNow | 17361 | 7 | — | 0260-volume.js |
| showSolidValues | 17368 | 17 | — | 0260-volume.js |
| solidRefresh | 17386 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17391 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17398 | 30 | — | 0260-volume.js |
| volumeSetup | 17429 | 10 | — | 0260-volume.js |
| realRegion | 17449 | 10 | — | 0260-volume.js |
| findRealRegion | 17459 | 58 | — | 0260-volume.js |
| signChanges | 17518 | 9 | — | 0260-volume.js |
| polar | 17527 | 1 | — | 0260-volume.js |
| regionExpr | 17530 | 6 | — | 0260-volume.js |
| regionNumeric | 17538 | 10 | — | 0260-volume.js |
| regionDigits | 17549 | 1 | — | 0260-volume.js |
| regionExact | 17555 | 1 | — | 0260-volume.js |
| regionIntegral | 17558 | 9 | — | 0260-volume.js |
| aboutValue | 17568 | 1 | — | 0260-volume.js |
| computeVolume | 17571 | 32 | — | 0260-volume.js |
| encOffer | 17606 | 9 | — | 0260-volume.js |
| computeSurface | 17617 | 64 | — | 0260-volume.js |
| encD | 17704 | 1 | — | 0260-volume.js |
| encGrid | 17706 | 5 | — | 0260-volume.js |
| encParts | 17712 | 22 | — | 0260-volume.js |
| encEdge | 17736 | 14 | — | 0260-volume.js |
| nearSimples | 17751 | 12 | — | 0260-volume.js |
| nearSimple | 17763 | 1 | — | 0260-volume.js |
| shiftSq | 17765 | 1 | — | 0260-volume.js |
| encValues | 17767 | 1 | — | 0260-volume.js |
| encRound | 17769 | 39 | — | 0260-volume.js |
| encRect | 17810 | 33 | — | 0260-volume.js |
| encSum | 17845 | 28 | — | 0260-volume.js |
| encNumeric | 17875 | 6 | — | 0260-volume.js |
| encText | 17882 | 12 | — | 0260-volume.js |
| encExpr | 17896 | 13 | — | 0260-volume.js |
| encIntegral | 17911 | 20 | — | 0260-volume.js |
| encRegion | 17934 | 34 | — | 0260-volume.js |
| computeEnclosed | 17969 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18059 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18060 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18073 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18085 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18106 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18108 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18208 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18281 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18298 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18298 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18300 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18307 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18322 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18330 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18336 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18370 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18380 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18392 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18476 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18482 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18491 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18563 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18565 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18574 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18599 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18630 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18696 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18716 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18729 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18740 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18741 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18747 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18797 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18798 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18804 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18828 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18837 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18868 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18875 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18878 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18885 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18903 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18907 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18931 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18938 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18943 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18944 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19128 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19141 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19191 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19199 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19215 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19249 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19267 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19268 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19275 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19281 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19293 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19298 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19313 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19332 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19353 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19403 | 10 | — | 0290-3d-plot-1.js |
| labText | 19414 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19417 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19418 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19429 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19444 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19449 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19468 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19483 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19512 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19514 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19516 | 1 | — | 0290-3d-plot-1.js |
| digits | 19518 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19528 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19532 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19539 | 29 | — | 0290-3d-plot-1.js |
| digText | 19569 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19578 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19580 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19582 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19586 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19598 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19678 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19687 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19703 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19710 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19883 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19910 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19939 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19960 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19972 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19985 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19998 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20056 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20059 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20088 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20166 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20197 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20238 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20283 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20290 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20296 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20305 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20310 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20316 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20317 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20318 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20322 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20323 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20324 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20332 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20384 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20408 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20465 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20495 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20526 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20550 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20557 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20612 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20619 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20830 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20849 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20892 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20895 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20896 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20898 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20902 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20908 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21023 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21072 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21092 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21227 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21240 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21297 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21418 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21583 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21626 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21826 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21847 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21849 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21860 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21879 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21910 | 1 | — | 0310-3d-plot-3.js |
| pp | 21912 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21915 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21922 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21932 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21939 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21977 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22017 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22025 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22032 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22062 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22064 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22071 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22088 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22102 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22177 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22292 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22362 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22391 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22444 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22469 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22528 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22540 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22792 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22796 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23579 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23592 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23613 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23644 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23864 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23865 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23867 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23876 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23877 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23879 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23882 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23883 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23889 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23900 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23901 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23914 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23947 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23961 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23981 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24004 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24028 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24049 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24064 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24084 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24110 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24120 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24144 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24157 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24183 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24720 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24726 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24728 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24747 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24805 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24809 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24815 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24823 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24835 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25039 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25042 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25045 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25046 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25047 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25073 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25080 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25092 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25101 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25121 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25144 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25150 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25154 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25173 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25211 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25255 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25289 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25291 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25292 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25298 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25300 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25312 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25325 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25337 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25348 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25367 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25380 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25402 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25409 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25421 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25426 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25471 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25499 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25514 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25551 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25619 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25839 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25864 | 14 | — | 0380-user-definitions.js |
| noteNames | 25879 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25898 | 8 | — | 0380-user-definitions.js |
| noArgument | 25907 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25908 | 27 | — | 0380-user-definitions.js |
| renameDef | 25939 | 9 | — | 0380-user-definitions.js |
| defsNow | 25949 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25955 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25971 | 1 | — | 0380-user-definitions.js |
| openDefs | 25972 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26116 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26124 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26143 | 9 | — | 0390-exchange-rates.js |
| openRates | 26152 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26186 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26196 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26197 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26206 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26217 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26227 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26271 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26292 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26304 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26317 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26330 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26331 | 28 | — | 0400-history-search-selection.js |
| selKey | 26364 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26365 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26389 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26414 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26422 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26451 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26459 | 12 | — | 0400-history-search-selection.js |
| selMore | 26471 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26544 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26549 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26561 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26562 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26578 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26587 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26612 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26637 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26651 | 7 | — | 0410-memory-keys.js |
| showMemory | 26658 | 9 | — | 0410-memory-keys.js |
| memOp | 26673 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26690 | 3 | — | 0410-memory-keys.js |
| memAdd | 26693 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26752 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26757 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26774 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26784 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26790 | 5 | — | 0420-what-is-new.js |
| closeNews | 26797 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26798 | 36 | newsCard, newsShown | 0420-what-is-new.js |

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
| quotNum | 27406 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27408 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27414 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27419 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27424 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27425 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27426 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27435 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27440 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27451 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27458 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27482 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27485 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27502 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27533 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27540 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27543 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27546 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27550 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27561 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27580 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27799 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27817 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27819 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27827 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27830 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27839 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27846 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27853 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27881 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27882 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27886 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27898 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27912 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27974 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28007 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28095 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28108 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28141 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28205 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28207 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28245 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28276 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28298 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28357 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28367 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28377 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28475 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28549 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28598 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28672 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28712 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28718 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28776 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28785 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28805 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28806 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28807 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28809 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28812 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28813 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28859 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28874 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28878 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28884 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28890 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28936 | 1 | — | 0450-conversion.js |
| fuelFrom | 28937 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28940 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28959 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28961 | 5 | — | 0460-statistics-1.js |
| statNum | 28967 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28982 | 5 | — | 0460-statistics-1.js |
| statVal | 28991 | 4 | — | 0460-statistics-1.js |
| statPlain | 29003 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29014 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29026 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29038 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29051 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29058 | 4 | — | 0460-statistics-1.js |
| statMedian | 29068 | 1 | — | 0460-statistics-1.js |
| statSum | 29072 | 5 | — | 0460-statistics-1.js |
| statOne | 29078 | 17 | — | 0460-statistics-1.js |
| allSame | 29098 | 1 | — | 0460-statistics-1.js |
| statLine | 29101 | 17 | — | 0460-statistics-1.js |
| statR2 | 29120 | 10 | — | 0460-statistics-1.js |
| statModels | 29131 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29250 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29263 | 21 | — | 0460-statistics-1.js |
| slipKey | 29312 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29314 | 155 | — | 0460-statistics-1.js |
| importDecode | 29484 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29501 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29522 | 7 | — | 0460-statistics-1.js |
| importParse | 29530 | 33 | — | 0460-statistics-1.js |
| importFailText | 29563 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29574 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29589 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29664 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29688 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29694 | 2 | — | 0460-statistics-1.js |
| noteWord | 29698 | 1 | — | 0460-statistics-1.js |
| noteUses | 29700 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29714 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30388 | 9 | — | 0460-statistics-1.js |
| DISTS | 30398 | 7 | — | 0460-statistics-1.js |
| distCheck | 30407 | 7 | — | 0460-statistics-1.js |
| distPdf | 30415 | 14 | — | 0460-statistics-1.js |
| distMoments | 30450 | 7 | — | 0470-statistics-2.js |
| distRange | 30457 | 8 | — | 0470-statistics-2.js |
| distExpr | 30471 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30488 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30531 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30559 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30575 | 8 | — | 0470-statistics-2.js |
| tickNum | 30583 | 1 | — | 0470-statistics-2.js |
| binStep | 30587 | 10 | — | 0470-statistics-2.js |
| statPoly | 30598 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30619 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30621 | 1 | — | 0470-statistics-2.js |
| statsNow | 30627 | 1 | — | 0470-statistics-2.js |
| statsWith | 30634 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30646 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30669 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30683 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31421 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31808 | 1 | — | 0480-tools-1.js |
| toolMatches | 31809 | 6 | — | 0480-tools-1.js |
| toolTexts | 31820 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31833 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31842 | 4 | — | 0480-tools-1.js |
| toolMoment | 31851 | 1 | — | 0480-tools-1.js |
| toolCopy | 31852 | 1 | — | 0480-tools-1.js |
| toolKeep | 31853 | 1 | — | 0480-tools-1.js |
| toolMemo | 31855 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31856 | 1 | — | 0480-tools-1.js |
| itApi | 31857 | 8 | — | 0480-tools-1.js |
| loadCAD | 31866 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31872 | 4 | — | 0480-tools-1.js |
| cadApi | 31876 | 12 | — | 0480-tools-1.js |
| openCAD | 31888 | 4 | — | 0480-tools-1.js |
| pickCad | 31894 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31919 | 8 | — | 0480-tools-1.js |
| cadArrived | 31927 | 26 | — | 0480-tools-1.js |
| loadAR | 31954 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31957 | 4 | — | 0480-tools-1.js |
| arApi | 31963 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31970 | 3 | — | 0480-tools-1.js |
| loadTech | 31976 | 4 | — | 0480-tools-1.js |
| jsonOf | 31980 | 1 | — | 0480-tools-1.js |
| techApi | 31981 | 23 | — | 0480-tools-1.js |
| openTech | 32004 | 3 | — | 0480-tools-1.js |
| addToolLine | 32009 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32023 | 1 | — | 0480-tools-1.js |
| itKindOf | 32028 | 15 | — | 0480-tools-1.js |
| itWork | 32043 | 4 | — | 0480-tools-1.js |
| itPreview | 32048 | 8 | — | 0480-tools-1.js |
| itCommit | 32057 | 8 | — | 0480-tools-1.js |
| updateItBand | 32068 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32084 | 3 | — | 0480-tools-1.js |
| useTool | 32087 | 11 | — | 0480-tools-1.js |
| toolRow | 32098 | 5 | — | 0480-tools-1.js |
| openTools | 32103 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32169 | 2 | — | 0480-tools-1.js |
| PV | 32172 | 23 | — | 0480-tools-1.js |
| PHYS | 32197 | 144 | — | 0480-tools-1.js |
| sigDigits | 32342 | 8 | — | 0480-tools-1.js |
| sigRound | 32352 | 13 | — | 0480-tools-1.js |
| unitShow | 32366 | 1 | — | 0480-tools-1.js |
| supNum | 32367 | 1 | — | 0480-tools-1.js |
| unitDim | 32370 | 8 | — | 0480-tools-1.js |
| ownPut | 32380 | 7 | — | 0480-tools-1.js |
| physValue | 32389 | 15 | — | 0480-tools-1.js |
| physParse | 32405 | 6 | — | 0480-tools-1.js |
| physSolve | 32412 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32453 | 189 | — | 0480-tools-1.js |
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
| histArith | 35078 | 1 | — | 0550-export.js |
| histValueOk | 35079 | 1 | — | 0550-export.js |
| saysExact | 35082 | 1 | — | 0550-export.js |
| keptValueOk | 35083 | 1 | — | 0550-export.js |
| histDec | 35091 | 1 | — | 0550-export.js |
| histKindCell | 35099 | 1 | — | 0550-export.js |
| histValueCell | 35106 | 1 | — | 0550-export.js |
| histSolFits | 35109 | 9 | — | 0550-export.js |
| histValueFits | 35121 | 21 | — | 0550-export.js |
| histToolFromFile | 35146 | 15 | — | 0550-export.js |
| exprForm | 35165 | 1 | — | 0550-export.js |
| histKeyExpr | 35166 | 1 | — | 0550-export.js |
| histFromComma | 35168 | 7 | — | 0550-export.js |
| histFromFile | 35179 | 6 | — | 0550-export.js |
| histExprFromFile | 35188 | 4 | — | 0550-export.js |
| histMinute | 35194 | 1 | — | 0550-export.js |
| histFileSame | 35207 | 23 | — | 0550-export.js |
| histAnswerKey | 35233 | 6 | — | 0550-export.js |
| histSameLine | 35242 | 2 | — | 0550-export.js |
| renumberRead | 35248 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35263 | 6 | — | 0550-export.js |
| parseHistoryFile | 35270 | 91 | — | 0550-export.js |
| histCsvKey | 35386 | 1 | — | 0550-export.js |
| readHistoryFile | 35395 | 85 | histPinned | 0550-export.js |
| historyFileText | 35484 | 1 | — | 0550-export.js |
| exportHistory | 35487 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35518 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35523 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35531 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35541 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35547 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35556 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35574 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35604 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35627 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35634 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35669 | 7 | — | 0570-back-pause.js |
| resetKeys | 35680 | 5 | — | 0570-back-pause.js |
| resetSheet | 35685 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35710 | 12 | — | 0570-back-pause.js |
| undoReady | 35724 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35728 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35730 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35733 | 7 | — | 0570-back-pause.js |
| resetAll | 35740 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35770 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35779 | 23 | — | 0570-back-pause.js |
| defsOf | 35802 | 1 | — | 0570-back-pause.js |
| namesGone | 35804 | 10 | — | 0570-back-pause.js |
| putBackLater | 35817 | 7 | — | 0570-back-pause.js |
| lostSheet | 35826 | 10 | — | 0570-back-pause.js |
| resetUndo | 35836 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35897 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35906 | 4 | — | 0570-back-pause.js |
| plainObj | 35910 | 1 | — | 0570-back-pause.js |
| keptInner | 35912 | 1 | — | 0570-back-pause.js |
| nameOk | 35914 | 1 | — | 0570-back-pause.js |
| textOk | 35915 | 1 | — | 0570-back-pause.js |
| defVarOk | 35916 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35917 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35920 | 2 | — | 0570-back-pause.js |
| backupValue | 35923 | 57 | — | 0570-back-pause.js |
| backupCheck | 35983 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36032 | 4 | — | 0570-back-pause.js |
| utf8Size | 36057 | 10 | — | 0570-back-pause.js |
| megabytes | 36067 | 1 | — | 0570-back-pause.js |
| groupedInt | 36068 | 1 | — | 0570-back-pause.js |
| backupOver | 36070 | 35 | — | 0570-back-pause.js |
| backupData | 36106 | 24 | — | 0570-back-pause.js |
| backupExport | 36130 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36167 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36181 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36199 | 13 | — | 0570-back-pause.js |
| backupArrived | 36213 | 7 | — | 0570-back-pause.js |
| backupSheet | 36221 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36251 | 1 | — | 0570-back-pause.js |
| defineEach | 36253 | 13 | — | 0570-back-pause.js |
| backupApply | 36266 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36317 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36318 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36351 | 3 | — | 0580-boot.js |
| activeSkin | 36354 | 1 | — | 0580-boot.js |
| skinFace | 36356 | 6 | — | 0580-boot.js |
| openSettingAt | 36363 | 8 | — | 0580-boot.js |
| openThemes | 36372 | 5 | — | 0580-boot.js |
| closeSkinTip | 36382 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36383 | 21 | skinTip | 0580-boot.js |
| tellBars | 36407 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36417 | 7 | — | 0580-boot.js |
| addKeyHint | 36425 | 4 | — | 0580-boot.js |
| syncKeyHints | 36429 | 6 | — | 0580-boot.js |
| fitKeyHints | 36437 | 13 | — | 0580-boot.js |
| applyTheme | 36451 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36482 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36506 | 20 | — | 0580-boot.js |
| chooseLanguage | 36529 | 5 | — | 0580-boot.js |
| langAutoLabel | 36535 | 5 | — | 0580-boot.js |
| langAutoNote | 36540 | 1 | — | 0580-boot.js |
| setLanguage | 36541 | 25 | — | 0580-boot.js |
| boot | 36590 | 28 | — | 0580-boot.js |
| startupMark | 36623 | 8 | — | 0580-boot.js |
| startEngine | 36631 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
