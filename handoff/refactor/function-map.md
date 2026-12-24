# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,700、ページの関数の一番上の関数 1,626、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22806 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30692 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29723 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24193 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5038 | 264 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22550 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25629 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27590 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13429 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34208 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16360 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24845 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21636 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32453 | 193 | tools | 0480-tools-1.js |
| openWhole | 8816 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18954 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31430 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20629 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19720 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16583 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21428 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29323 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11167 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32206 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17146 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25982 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16105 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4514 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15857 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14132 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11330 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1725 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2717 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27824 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10546 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1732 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2222 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2458 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26152 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7945 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2682 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26280 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29596 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1729 | 48 | 2 | keepLine, releaseKept |
| histSel | 1707 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1734 | 7 | 2 | liveCell, liveCellOff |
| page | 2016 | 7 | 2 | setPage, settingsChanged |
| sugData | 12250 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1709 | 5 | 2 | memAdd, memOp |
| backupTip | 36328 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1707 | 4 | 2 | closeNews, showNews |
| fromBand | 1735 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5004 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5004 | 3 | 2 | commit, commitWork |
| skinTip | 36393 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1707 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1734 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1805 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1733 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5004 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11707 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12250 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35040 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 44 | 1 | applyNumFmt |
| commaMode | 898 | 34 | 1 | applyNumFmt |
| engineReady | 3291 | 11 | 1 | startEngine |
| ansNos | 1608 | 9 | 1 | setAnsNos |
| PRO | 1157 | 6 | 1 | proChanged |
| keysFolded | 2266 | 6 | 1 | foldKeys |
| dualKeys | 2222 | 5 | 1 | applyDualKeys |
| histTouching | 1748 | 4 | 1 | histTouchEnd |
| rpnKeys | 2175 | 4 | 1 | buildKeypad |
| digitsSeen | 27028 | 4 | 1 | digitsMark |
| histReveal | 1738 | 3 | 1 | revealHistLine |
| pinch | 1865 | 3 | 1 | bindPinch |
| engineName | 34553 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1733 | 2 | 1 | showPreview |
| progEl | 2394 | 2 | 1 | progBand |
| previewTimer | 3291 | 2 | 1 | exprChanged |
| busyTimer | 5004 | 2 | 1 | commitWork |
| flashTimer | 5323 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 778 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 333 | 1 | — | 0020-helpers.js |
| trf | 336 | 1 | — | 0020-helpers.js |
| debounce | 341 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| own | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 4 | — | 0020-helpers.js |
| copyText | 391 | 4 | — | 0020-helpers.js |
| openUrl | 395 | 4 | — | 0020-helpers.js |
| manualLang | 409 | 1 | — | 0020-helpers.js |
| manualUrl | 410 | 1 | — | 0020-helpers.js |
| manualPdf | 411 | 1 | — | 0020-helpers.js |
| loadManual | 412 | 11 | — | 0020-helpers.js |
| openManualWeb | 424 | 4 | — | 0020-helpers.js |
| openManual | 429 | 13 | — | 0020-helpers.js |
| renderManual | 442 | 32 | — | 0020-helpers.js |
| manualGo | 474 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 574 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 756 | 1 | — | 0040-settings.js |
| clampText | 757 | 1 | — | 0040-settings.js |
| textFactor | 758 | 1 | — | 0040-settings.js |
| textScale | 759 | 1 | — | 0040-settings.js |
| histScale | 760 | 1 | — | 0040-settings.js |
| wrapMode | 768 | 1 | — | 0040-settings.js |
| wrapChars | 769 | 1 | — | 0040-settings.js |
| applyWrap | 770 | 5 | — | 0040-settings.js |
| applyTextSize | 779 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 795 | 5 | refitT | 0040-settings.js |
| setTextFactor | 802 | 8 | — | 0040-settings.js |
| saveSettings | 860 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 880 | 4 | — | 0050-number-format.js |
| localeFormat | 887 | 11 | — | 0050-number-format.js |
| groupLike | 905 | 14 | — | 0050-number-format.js |
| applyNumFmt | 920 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 952 | 14 | — | 0050-number-format.js |
| isDigit | 966 | 1 | — | 0050-number-format.js |
| ungroupDots | 972 | 5 | — | 0050-number-format.js |
| toInternal | 977 | 10 | — | 0050-number-format.js |
| basedPoint | 988 | 1 | — | 0050-number-format.js |
| toDisplay | 991 | 1 | — | 0050-number-format.js |
| answerDisplay | 993 | 1 | — | 0050-number-format.js |
| withSigns | 994 | 9 | — | 0050-number-format.js |
| mathSource | 1020 | 13 | — | 0050-number-format.js |
| commaMath | 1034 | 17 | — | 0050-number-format.js |
| decSign | 1052 | 1 | — | 0050-number-format.js |
| digitSpaces | 1064 | 23 | — | 0050-number-format.js |
| groupedRun | 1090 | 11 | — | 0050-number-format.js |
| barsProblem | 1104 | 5 | — | 0050-number-format.js |
| formatProblem | 1110 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1158 | 8 | — | 0060-pro.js |
| proOffered | 1166 | 1 | — | 0060-pro.js |
| hasPro | 1167 | 1 | — | 0060-pro.js |
| proGate | 1238 | 6 | — | 0060-pro.js |
| maxPrecision | 1244 | 1 | — | 0060-pro.js |
| try3dLeft | 1254 | 4 | — | 0060-pro.js |
| can3d | 1258 | 1 | — | 0060-pro.js |
| may3d | 1260 | 1 | — | 0060-pro.js |
| open3dOk | 1262 | 6 | — | 0060-pro.js |
| startTry3d | 1268 | 6 | — | 0060-pro.js |
| endTry3d | 1275 | 7 | — | 0060-pro.js |
| showTry3d | 1282 | 1 | — | 0060-pro.js |
| trycadLeft | 1287 | 1 | — | 0060-pro.js |
| trycadMark | 1291 | 1 | — | 0060-pro.js |
| trycadWasOn | 1292 | 1 | — | 0060-pro.js |
| cadOk | 1293 | 12 | — | 0060-pro.js |
| endTrycad | 1305 | 6 | — | 0060-pro.js |
| left3d | 1313 | 6 | — | 0060-pro.js |
| reviewApi | 1343 | 4 | — | 0060-pro.js |
| reviewRec | 1347 | 1 | — | 0060-pro.js |
| installTime | 1355 | 6 | — | 0060-pro.js |
| reviewWhy | 1362 | 22 | — | 0060-pro.js |
| reviewMoment | 1385 | 6 | — | 0060-pro.js |
| askReview | 1391 | 6 | — | 0060-pro.js |
| reviewNote | 1397 | 1 | — | 0060-pro.js |
| noteUse | 1403 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1408 | 9 | — | 0060-pro.js |
| reviewDone | 1418 | 7 | — | 0060-pro.js |
| decimalsOnly | 1432 | 1 | — | 0060-pro.js |
| optsFor | 1433 | 4 | — | 0060-pro.js |
| addNotes | 1440 | 4 | — | 0060-pro.js |
| exactBeside | 1447 | 4 | — | 0060-pro.js |
| plainerForms | 1451 | 17 | — | 0060-pro.js |
| engineOpts | 1468 | 7 | — | 0060-pro.js |
| timeLimit | 1498 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1516 | 14 | — | 0070-history.js |
| histLineCheck | 1556 | 16 | — | 0070-history.js |
| validAnsNo | 1572 | 1 | — | 0070-history.js |
| histNoOf | 1590 | 1 | — | 0070-history.js |
| numberLines | 1593 | 6 | histNo | 0070-history.js |
| ansSkip | 1607 | 1 | — | 0070-history.js |
| setAnsNos | 1616 | 4 | ansNos | 0070-history.js |
| ansOf | 1622 | 13 | — | 0070-history.js |
| ansFollowHistory | 1637 | 13 | — | 0070-history.js |
| ansNowIndex | 1651 | 6 | — | 0070-history.js |
| ansNowAt | 1658 | 6 | — | 0070-history.js |
| toAsk | 1679 | 1 | — | 0070-history.js |
| askUses | 1680 | 16 | — | 0070-history.js |
| saveHistoryNow | 1697 | 1 | — | 0070-history.js |
| trimHistory | 1700 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1759 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1765 | 1 | — | 0080-elements-1.js |
| histUser | 1766 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1767 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1793 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1808 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1819 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1841 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1847 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1866 | 1 | — | 0080-elements-1.js |
| pinchApply | 1869 | 9 | — | 0080-elements-1.js |
| freezeLong | 1882 | 9 | — | 0080-elements-1.js |
| thawLong | 1891 | 1 | — | 0080-elements-1.js |
| bindPinch | 1892 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2002 | 1 | — | 0080-elements-1.js |
| makeKey | 2041 | 44 | — | 0080-elements-1.js |
| bindPress | 2088 | 26 | — | 0080-elements-1.js |
| openVarPop | 2117 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2131 | 1 | — | 0080-elements-1.js |
| symPage | 2135 | 23 | — | 0080-elements-1.js |
| symFields | 2159 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2176 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2224 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2247 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2248 | 12 | — | 0080-elements-1.js |
| foldKeys | 2267 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2283 | 35 | — | 0080-elements-1.js |
| setPage | 2318 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2331 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2344 | 9 | — | 0080-elements-1.js |
| progOn | 2364 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2365 | 4 | — | 0080-elements-1.js |
| progType | 2370 | 7 | — | 0080-elements-1.js |
| progInt | 2378 | 5 | — | 0080-elements-1.js |
| progParts | 2383 | 11 | — | 0080-elements-1.js |
| progBand | 2395 | 10 | progEl | 0080-elements-1.js |
| progSave | 2405 | 1 | — | 0080-elements-1.js |
| rpnClean | 2421 | 10 | — | 0080-elements-1.js |
| rpnItem | 2432 | 8 | — | 0080-elements-1.js |
| rpnLine | 2441 | 1 | — | 0080-elements-1.js |
| rpnFill | 2443 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2450 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2457 | 1 | — | 0080-elements-1.js |
| rpnSave | 2459 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2460 | 1 | — | 0080-elements-1.js |
| rpnKey | 2464 | 7 | — | 0080-elements-1.js |
| rpnArg | 2474 | 14 | — | 0080-elements-1.js |
| rpnWork | 2491 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2501 | 1 | — | 0080-elements-1.js |
| rpnTake | 2502 | 15 | — | 0080-elements-1.js |
| rpnOp | 2517 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2542 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2553 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2564 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2570 | 7 | — | 0080-elements-1.js |
| rpnShown | 2581 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2594 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2625 | 6 | — | 0080-elements-1.js |
| progRefresh | 2632 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2637 | 37 | — | 0080-elements-1.js |
| offerUndo | 2683 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2688 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2706 | 8 | — | 0080-elements-1.js |
| tgt | 2718 | 1 | — | 0080-elements-1.js |
| targetChanged | 2719 | 1 | — | 0080-elements-1.js |
| boxSelected | 2721 | 1 | — | 0080-elements-1.js |
| insert | 2722 | 32 | — | 0080-elements-1.js |
| naturalKey | 2759 | 17 | — | 0080-elements-1.js |
| naturalMove | 2778 | 11 | — | 0080-elements-1.js |
| mlOn | 2796 | 1 | — | 0080-elements-1.js |
| mlSetup | 2807 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2836 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2838 | 1 | — | 0080-elements-1.js |
| mlFromField | 2841 | 12 | — | 0080-elements-1.js |
| mlChanged | 2854 | 12 | — | 0080-elements-1.js |
| mlWords | 2867 | 5 | — | 0080-elements-1.js |
| mlTeX | 2877 | 15 | — | 0080-elements-1.js |
| mlInsert | 2893 | 11 | — | 0080-elements-1.js |
| mlAction | 2905 | 9 | — | 0080-elements-1.js |
| action | 2914 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3004 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3122 | 14 | — | 0080-elements-1.js |
| autosize | 3136 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3158 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3165 | 15 | — | 0080-elements-1.js |
| revealX | 3180 | 15 | — | 0080-elements-1.js |
| focusExpr | 3195 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3213 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3246 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3264 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3275 | 6 | — | 0090-elements-2.js |
| normalizeField | 3281 | 7 | — | 0090-elements-2.js |
| noteField | 3298 | 9 | — | 0090-elements-2.js |
| stepField | 3307 | 13 | — | 0090-elements-2.js |
| syncTyping | 3322 | 1 | — | 0090-elements-2.js |
| exprChanged | 3323 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3344 | 1 | — | 0090-elements-2.js |
| asRead | 3345 | 1 | — | 0090-elements-2.js |
| treeProblem | 3347 | 16 | — | 0090-elements-2.js |
| isOpen | 3364 | 1 | — | 0090-elements-2.js |
| updateMathView | 3368 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3398 | 8 | — | 0090-elements-2.js |
| mathMarks | 3409 | 9 | — | 0090-elements-2.js |
| naturalSource | 3421 | 8 | — | 0090-elements-2.js |
| revealAt | 3429 | 10 | — | 0090-elements-2.js |
| revealIn | 3440 | 5 | — | 0090-elements-2.js |
| inputNotes | 3477 | 74 | — | 0090-elements-2.js |
| withNotes | 3553 | 10 | — | 0090-elements-2.js |
| previewFor | 3565 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3590 | 9 | — | 0090-elements-2.js |
| previewRefs | 3602 | 9 | — | 0090-elements-2.js |
| runPreview | 3611 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3648 | 16 | — | 0090-elements-2.js |
| shownText | 3665 | 6 | — | 0090-elements-2.js |
| displayResult | 3671 | 6 | — | 0090-elements-2.js |
| copyResultText | 3679 | 5 | — | 0090-elements-2.js |
| latexOf | 3687 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3721 | 20 | — | 0090-elements-2.js |
| ungroupText | 3743 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3749 | 4 | — | 0090-elements-2.js |
| resultText | 3753 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3764 | 40 | — | 0090-elements-2.js |
| supText | 3817 | 1 | — | 0090-elements-2.js |
| topApprox | 3819 | 13 | — | 0090-elements-2.js |
| resultLines | 3833 | 7 | — | 0090-elements-2.js |
| hasUnits | 3841 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3847 | 7 | — | 0090-elements-2.js |
| numberNodes | 3857 | 41 | — | 0090-elements-2.js |
| plainInto | 3899 | 14 | — | 0090-elements-2.js |
| groupText | 3919 | 14 | — | 0090-elements-2.js |
| mathWords | 3937 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4001 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4032 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4069 | 7 | — | 0090-elements-2.js |
| showResult | 4076 | 20 | — | 0090-elements-2.js |
| showReply | 4096 | 1 | — | 0090-elements-2.js |
| fitLines | 4099 | 33 | — | 0090-elements-2.js |
| isMathWord | 4135 | 1 | — | 0090-elements-2.js |
| mathResult | 4138 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4278 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4279 | 6 | — | 0090-elements-2.js |
| localMessage | 4285 | 13 | — | 0090-elements-2.js |
| sayable | 4306 | 1 | — | 0090-elements-2.js |
| POLE | 4307 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4308 | 1 | — | 0090-elements-2.js |
| typedCall | 4310 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4314 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4325 | 1 | — | 0100-giac-1.js |
| casKind | 4329 | 4 | — | 0100-giac-1.js |
| lateReply | 4333 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4335 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4346 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4347 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4357 | 7 | — | 0100-giac-1.js |
| casHint | 4365 | 13 | — | 0100-giac-1.js |
| casLoad | 4381 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4385 | 9 | — | 0100-giac-1.js |
| casFailText | 4396 | 1 | — | 0100-giac-1.js |
| casPlain | 4403 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4404 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4409 | 6 | — | 0100-giac-1.js |
| casChecks | 4418 | 1 | — | 0100-giac-1.js |
| casSame | 4419 | 1 | — | 0100-giac-1.js |
| casClose | 4419 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4420 | 1 | — | 0100-giac-1.js |
| casCheck | 4420 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4427 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4457 | 21 | — | 0100-giac-1.js |
| casAngled | 4483 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4489 | 12 | — | 0100-giac-1.js |
| casSigned | 4504 | 9 | — | 0100-giac-1.js |
| casTry | 4514 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4660 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4683 | 64 | — | 0100-giac-1.js |
| whyNone | 4748 | 6 | — | 0100-giac-1.js |
| topArgs | 4755 | 10 | — | 0100-giac-1.js |
| orderNote | 4767 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4770 | 1 | — | 0100-giac-1.js |
| engineForm | 4771 | 1 | — | 0100-giac-1.js |
| exactAgain | 4782 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4793 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4831 | 15 | — | 0100-giac-1.js |
| quantityName | 4846 | 1 | — | 0100-giac-1.js |
| dimText | 4848 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4860 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4865 | 25 | — | 0100-giac-1.js |
| showPreview | 4898 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4910 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4911 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4912 | 36 | — | 0100-giac-1.js |
| inchHint | 4951 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4962 | 1 | — | 0100-giac-1.js |
| symbolNote | 4965 | 20 | — | 0100-giac-1.js |
| inchNote | 4985 | 11 | — | 0100-giac-1.js |
| cutMessage | 4997 | 6 | — | 0100-giac-1.js |
| commit | 5019 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5035 | 3 | — | 0100-giac-1.js |
| commitWork | 5038 | 264 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5317 | 1 | — | 0100-giac-1.js |
| keptStale | 5318 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5320 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5324 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5331 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5377 | 19 | — | 0100-giac-1.js |
| releaseKept | 5398 | 31 | kept | 0100-giac-1.js |
| keptCut | 5435 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5486 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5510 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5520 | 16 | — | 0100-giac-1.js |
| definitionMade | 5536 | 24 | — | 0100-giac-1.js |
| setInput | 5560 | 12 | — | 0100-giac-1.js |
| hasAns | 5578 | 1 | — | 0110-giac-2.js |
| ansResolved | 5579 | 14 | — | 0110-giac-2.js |
| ansAgain | 5598 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5622 | 7 | — | 0110-giac-2.js |
| announce | 5654 | 7 | — | 0110-giac-2.js |
| formBoxes | 5687 | 1 | — | 0110-giac-2.js |
| cfRow | 5689 | 1 | — | 0110-giac-2.js |
| cfCol | 5690 | 1 | — | 0110-giac-2.js |
| cfOp | 5691 | 1 | — | 0110-giac-2.js |
| cfBig | 5692 | 1 | — | 0110-giac-2.js |
| cfT | 5693 | 1 | — | 0110-giac-2.js |
| cfLbl | 5694 | 1 | — | 0110-giac-2.js |
| textWidth | 5794 | 1 | — | 0110-giac-2.js |
| cfTeX | 5796 | 1 | — | 0110-giac-2.js |
| renderTeX | 5797 | 4 | — | 0110-giac-2.js |
| scanBox | 5805 | 11 | — | 0110-giac-2.js |
| boxText | 5817 | 5 | — | 0110-giac-2.js |
| isName | 5822 | 1 | — | 0110-giac-2.js |
| asUnknown | 5825 | 5 | — | 0110-giac-2.js |
| formUnknown | 5833 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5835 | 9 | — | 0110-giac-2.js |
| formVar | 5845 | 5 | — | 0110-giac-2.js |
| formValue | 5850 | 10 | — | 0110-giac-2.js |
| eqNames | 5861 | 4 | — | 0110-giac-2.js |
| countEq | 5865 | 1 | — | 0110-giac-2.js |
| formProblems | 5867 | 36 | — | 0110-giac-2.js |
| formMissing | 5904 | 9 | — | 0110-giac-2.js |
| openForm | 5914 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6037 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6099 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6123 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6173 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6177 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6212 | 7 | — | 0110-giac-2.js |
| showCellPos | 6219 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6224 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6252 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6262 | 1 | — | 0110-giac-2.js |
| buildEquations | 6263 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6297 | 2 | — | 0110-giac-2.js |
| removeEquation | 6299 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6310 | 6 | — | 0110-giac-2.js |
| eqSide | 6317 | 5 | — | 0110-giac-2.js |
| solveExpr | 6322 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6336 | 4 | — | 0110-giac-2.js |
| closeForm | 6340 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6352 | 4 | — | 0110-giac-2.js |
| focusBox | 6359 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6368 | 11 | — | 0110-giac-2.js |
| formEnter | 6382 | 17 | — | 0110-giac-2.js |
| formChanged | 6399 | 68 | — | 0110-giac-2.js |
| revealResult | 6471 | 14 | — | 0110-giac-2.js |
| formInsert | 6486 | 17 | — | 0110-giac-2.js |
| formCalculate | 6503 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6536 | 8 | — | 0110-giac-2.js |
| formRestore | 6544 | 8 | — | 0110-giac-2.js |
| formRemember | 6553 | 19 | — | 0110-giac-2.js |
| keepDraft | 6575 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6580 | 5 | — | 0110-giac-2.js |
| formStep | 6586 | 14 | — | 0110-giac-2.js |
| formClear | 6600 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6611 | 23 | — | 0110-giac-2.js |
| matrixCells | 6635 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6645 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6658 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6675 | 11 | — | 0110-giac-2.js |
| pasteValue | 6688 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6696 | 10 | — | 0110-giac-2.js |
| pastedValues | 6707 | 12 | — | 0110-giac-2.js |
| pasteText | 6721 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6727 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6794 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6803 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6832 | 27 | — | 0110-giac-2.js |
| parseBlock | 6859 | 17 | — | 0110-giac-2.js |
| formPaste | 6876 | 42 | — | 0110-giac-2.js |
| splitTop | 6920 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6931 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6974 | 9 | — | 0110-giac-2.js |
| hasX | 6989 | 1 | — | 0110-giac-2.js |
| r6 | 6990 | 1 | — | 0110-giac-2.js |
| eqVars | 6991 | 4 | — | 0110-giac-2.js |
| formGraphable | 6995 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7015 | 12 | — | 0110-giac-2.js |
| around | 7027 | 1 | — | 0110-giac-2.js |
| pairText | 7028 | 1 | — | 0110-giac-2.js |
| formGraph | 7029 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7113 | 11 | — | 0120-giac-3.js |
| plotSystem | 7125 | 15 | — | 0120-giac-3.js |
| matrixRows | 7151 | 15 | — | 0120-giac-3.js |
| graphRoute | 7166 | 39 | — | 0120-giac-3.js |
| graphOf | 7205 | 23 | — | 0120-giac-3.js |
| graphLabel | 7229 | 2 | — | 0120-giac-3.js |
| plottable | 7236 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7245 | 1 | — | 0120-giac-3.js |
| beforeClose | 7247 | 4 | — | 0120-giac-3.js |
| selectBox | 7253 | 17 | — | 0120-giac-3.js |
| firstPart | 7272 | 1 | — | 0120-giac-3.js |
| referenceParts | 7286 | 1 | — | 0120-giac-3.js |
| referenceText | 7287 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7288 | 1 | — | 0120-giac-3.js |
| lineRefs | 7290 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7291 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7318 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7325 | 20 | — | 0120-giac-3.js |
| putAns | 7349 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7360 | 1 | — | 0120-giac-3.js |
| isOwnName | 7371 | 1 | — | 0120-giac-3.js |
| ansApart | 7372 | 1 | — | 0120-giac-3.js |
| ansFixed | 7373 | 12 | — | 0120-giac-3.js |
| ansNot | 7385 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7399 | 1 | — | 0120-giac-3.js |
| rowValue | 7430 | 8 | — | 0120-giac-3.js |
| insertText | 7441 | 1 | — | 0120-giac-3.js |
| wrapValue | 7442 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7445 | 7 | — | 0120-giac-3.js |
| roundHowText | 7453 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7459 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7465 | 1 | — | 0120-giac-3.js |
| sureZeros | 7470 | 5 | — | 0120-giac-3.js |
| farFrom | 7476 | 8 | — | 0120-giac-3.js |
| halfUlp | 7485 | 1 | — | 0120-giac-3.js |
| keptValue | 7493 | 7 | — | 0120-giac-3.js |
| applyUnc | 7502 | 1 | — | 0120-giac-3.js |
| settlePM | 7507 | 1 | — | 0120-giac-3.js |
| settleUnc | 7512 | 22 | — | 0120-giac-3.js |
| pmRight | 7551 | 1 | — | 0120-giac-3.js |
| lossKind | 7552 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7567 | 1 | — | 0120-giac-3.js |
| lossFound | 7570 | 18 | — | 0120-giac-3.js |
| settleLoss | 7590 | 34 | — | 0120-giac-3.js |
| lossPreview | 7626 | 6 | — | 0120-giac-3.js |
| decParts | 7634 | 1 | — | 0120-giac-3.js |
| sigDigits | 7636 | 1 | — | 0120-giac-3.js |
| roundSig | 7638 | 1 | — | 0120-giac-3.js |
| decAgree | 7640 | 1 | — | 0120-giac-3.js |
| curPrecision | 7642 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7646 | 1 | — | 0120-giac-3.js |
| ansBack | 7662 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7680 | 1 | — | 0120-giac-3.js |
| bigGet | 7686 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7689 | 1 | — | 0120-giac-3.js |
| bigTried | 7690 | 1 | — | 0120-giac-3.js |
| hpGet | 7691 | 1 | — | 0120-giac-3.js |
| selUnc | 7695 | 5 | — | 0120-giac-3.js |
| lineUsable | 7701 | 1 | — | 0120-giac-3.js |
| refApprox | 7703 | 6 | — | 0120-giac-3.js |
| refineRefs | 7713 | 36 | — | 0120-giac-3.js |
| askExact | 7755 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7763 | 10 | — | 0120-giac-3.js |
| knowSure | 7775 | 26 | — | 0120-giac-3.js |
| sureRefs | 7802 | 1 | — | 0120-giac-3.js |
| lineAgain | 7808 | 1 | — | 0120-giac-3.js |
| ungrouped | 7809 | 1 | — | 0120-giac-3.js |
| bigExact | 7810 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7851 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7863 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7869 | 4 | — | 0120-giac-3.js |
| insertResult | 7874 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7912 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7921 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7923 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7929 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7930 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7938 | 1 | — | 0120-giac-3.js |
| renderHistory | 7946 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7985 | 4 | — | 0120-giac-3.js |
| drawOlder | 7989 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8004 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8008 | 12 | — | 0120-giac-3.js |
| historyItem | 8021 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8084 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8110 | 16 | — | 0120-giac-3.js |
| oneItems | 8132 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8133 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8134 | 11 | — | 0120-giac-3.js |
| oneLines | 8145 | 14 | — | 0120-giac-3.js |
| edgeFade | 8161 | 6 | — | 0120-giac-3.js |
| fadeSel | 8171 | 1 | — | 0120-giac-3.js |
| fadesIn | 8172 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8185 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8194 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8220 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8271 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8272 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8280 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8314 | 93 | — | 0120-giac-3.js |
| functionOfX | 8410 | 8 | — | 0120-giac-3.js |
| outerParens | 8419 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8438 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8497 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8507 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8517 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8530 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8534 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8546 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8548 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8561 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8564 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8584 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8590 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8591 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8598 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8628 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8629 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8633 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8651 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8769 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8816 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9002 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9064 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9096 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9117 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10231 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10245 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10248 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10254 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10255 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10272 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10276 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10277 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10289 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10299 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10361 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10401 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10530 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10572 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10579 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10580 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10592 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10593 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10594 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10595 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10601 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10627 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10635 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10701 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10743 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10752 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10761 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10770 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10780 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10794 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10810 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10815 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10827 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10828 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10830 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10833 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10839 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10852 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10853 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10855 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10862 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10880 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10891 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10896 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10910 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10926 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10940 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10941 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10990 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10992 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11035 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11053 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11061 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11082 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11083 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11096 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11112 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11146 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11162 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11167 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11322 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11331 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11349 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11358 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11379 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11385 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11406 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11412 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11422 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11437 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11469 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11474 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11513 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11542 | 17 | — | 0150-a-line-of-the.js |
| panel | 11561 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11606 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11679 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11687 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11708 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11713 | 14 | — | 0160-examples.js |
| runStarter | 11727 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11737 | 1 | — | 0160-examples.js |
| useExample | 11879 | 5 | — | 0160-examples.js |
| openExamples | 11884 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11918 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11953 | 7 | — | 0170-catalogs.js |
| catName | 11997 | 1 | — | 0170-catalogs.js |
| openCatalog | 12116 | 73 | — | 0170-catalogs.js |
| catalogRow | 12189 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12223 | 11 | — | 0170-catalogs.js |
| useItem | 12234 | 5 | — | 0170-catalogs.js |
| unitText | 12276 | 5 | — | 0170-catalogs.js |
| loadSugData | 12281 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12288 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12316 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12332 | 15 | — | 0170-catalogs.js |
| unitsIn | 12349 | 14 | — | 0170-catalogs.js |
| unitNote | 12363 | 1 | — | 0170-catalogs.js |
| conversionChips | 12398 | 13 | — | 0170-catalogs.js |
| nameChips | 12413 | 40 | — | 0170-catalogs.js |
| unitCategory | 12454 | 4 | — | 0170-catalogs.js |
| showSuggest | 12458 | 11 | — | 0170-catalogs.js |
| applySuggest | 12470 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12491 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12533 | 62 | — | 0170-catalogs.js |
| argContext | 12600 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12618 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12654 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12682 | 1 | — | 0180-plot.js |
| topParts | 12684 | 12 | — | 0180-plot.js |
| topEquals | 12697 | 9 | — | 0180-plot.js |
| polarText | 12707 | 1 | — | 0180-plot.js |
| lineItems | 12709 | 28 | — | 0180-plot.js |
| equal2dKey | 12741 | 1 | — | 0180-plot.js |
| equal2dFor | 12742 | 9 | — | 0180-plot.js |
| plotItems | 12751 | 7 | — | 0180-plot.js |
| itemDefines | 12761 | 1 | — | 0180-plot.js |
| boxKind | 12776 | 1 | — | 0180-plot.js |
| tRange | 12778 | 1 | — | 0180-plot.js |
| sampleCurve | 12780 | 27 | — | 0180-plot.js |
| marchCells | 12809 | 48 | — | 0180-plot.js |
| gridAxis | 12857 | 1 | — | 0180-plot.js |
| computeImplicit | 12859 | 50 | — | 0180-plot.js |
| implicitWindow | 12910 | 8 | — | 0180-plot.js |
| shownExpr | 12921 | 1 | — | 0180-plot.js |
| setItems | 12922 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12962 | 1 | — | 0190-sliders.js |
| sliderLetters | 12964 | 10 | — | 0190-sliders.js |
| withSliders | 12975 | 8 | — | 0190-sliders.js |
| sliderOf | 12986 | 9 | — | 0190-sliders.js |
| sliderSet | 12995 | 5 | — | 0190-sliders.js |
| sliderValues | 13000 | 5 | — | 0190-sliders.js |
| sliderShown | 13005 | 1 | — | 0190-sliders.js |
| sliderBox | 13008 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13136 | 22 | — | 0190-sliders.js |
| sliderGif | 13160 | 39 | — | 0190-sliders.js |
| frameWithBand | 13200 | 12 | — | 0190-sliders.js |
| closedCurve | 13214 | 6 | — | 0190-sliders.js |
| selfCrossings | 13226 | 35 | — | 0190-sliders.js |
| crossesItself | 13261 | 38 | — | 0190-sliders.js |
| overlapShare | 13302 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13338 | 1 | — | 0190-sliders.js |
| curveValue | 13339 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13355 | 23 | — | 0190-sliders.js |
| computeCurves | 13378 | 12 | — | 0190-sliders.js |
| curvesBox | 13391 | 8 | — | 0190-sliders.js |
| drawCurves | 13399 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13419 | 10 | — | 0190-sliders.js |
| openPlot | 13429 | 207 | — | 0190-sliders.js |
| openPlotWith | 13644 | 30 | — | 0190-sliders.js |
| askEngine | 13679 | 4 | — | 0190-sliders.js |
| askNumber | 13688 | 4 | — | 0190-sliders.js |
| askText | 13694 | 1 | — | 0190-sliders.js |
| withoutC | 13698 | 8 | — | 0190-sliders.js |
| applyPending | 13707 | 45 | — | 0190-sliders.js |
| compute | 13752 | 98 | — | 0190-sliders.js |
| autoView | 13850 | 50 | — | 0190-sliders.js |
| ctlRoom | 13901 | 4 | — | 0190-sliders.js |
| withoutRoom | 13906 | 5 | — | 0190-sliders.js |
| gifRoom | 13912 | 5 | — | 0190-sliders.js |
| niceStep | 13917 | 6 | — | 0190-sliders.js |
| engineNum | 13925 | 3 | — | 0190-sliders.js |
| fmt | 13929 | 7 | — | 0190-sliders.js |
| gridValues | 13938 | 8 | — | 0190-sliders.js |
| viewOk | 13947 | 4 | — | 0190-sliders.js |
| draw | 13951 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14062 | 27 | — | 0190-sliders.js |
| shortValue | 14091 | 10 | — | 0190-sliders.js |
| zoom | 14101 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14132 | 134 | — | 0190-sliders.js |
| showPoint | 14266 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14292 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14340 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14341 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14346 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14362 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14366 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14367 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14382 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14411 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14421 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14442 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14494 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14499 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14501 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14505 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14516 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14527 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14537 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14563 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14579 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14600 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14607 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14614 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14633 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14651 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14653 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14666 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14693 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14695 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14700 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14713 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14721 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14723 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14743 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14766 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14772 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14779 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14798 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14829 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14841 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14854 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14856 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14861 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14867 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14868 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14870 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14871 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14878 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14889 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14917 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14985 | 62 | — | 0230-area.js |
| syncAreaBox | 15048 | 8 | — | 0230-area.js |
| setAreaOpen | 15058 | 11 | — | 0230-area.js |
| revToggled | 15071 | 11 | — | 0230-area.js |
| revFailed | 15090 | 6 | — | 0230-area.js |
| revLit | 15096 | 1 | — | 0230-area.js |
| revTo3d | 15097 | 25 | — | 0230-area.js |
| revHint | 15124 | 13 | — | 0230-area.js |
| revReady | 15139 | 7 | — | 0230-area.js |
| buildShapes | 15150 | 27 | — | 0230-area.js |
| buildShapes2d | 15177 | 1 | — | 0230-area.js |
| drawShape2d | 15180 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15192 | 23 | — | 0230-area.js |
| areaG | 15215 | 1 | — | 0230-area.js |
| areaTyped | 15219 | 1 | — | 0230-area.js |
| areaPairChanged | 15220 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15292 | 16 | — | 0230-area.js |
| findCrossings | 15312 | 35 | — | 0230-area.js |
| crossingsOver | 15350 | 12 | — | 0230-area.js |
| niceNumber | 15364 | 14 | — | 0230-area.js |
| short | 15378 | 1 | — | 0230-area.js |
| numberPart | 15380 | 4 | — | 0230-area.js |
| splitRoots | 15385 | 8 | — | 0230-area.js |
| computeArea | 15396 | 11 | — | 0230-area.js |
| areaNotDrawn | 15408 | 10 | — | 0230-area.js |
| areaKey | 15419 | 4 | — | 0230-area.js |
| showAreaMode | 15423 | 7 | — | 0230-area.js |
| setAreaMode | 15430 | 11 | — | 0230-area.js |
| revealArea | 15442 | 9 | — | 0230-area.js |
| computeAreaOnly | 15452 | 75 | — | 0230-area.js |
| seriesY | 15529 | 11 | — | 0230-area.js |
| drawArea | 15540 | 88 | — | 0230-area.js |
| fmtK | 15629 | 5 | — | 0230-area.js |
| revState | 15635 | 4 | — | 0230-area.js |
| revUndoable | 15639 | 12 | — | 0230-area.js |
| revRestore | 15651 | 7 | — | 0230-area.js |
| revOpen | 15659 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15678 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15679 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15681 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15686 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15698 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15701 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15716 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15750 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15757 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15765 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15786 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15796 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15800 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15855 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15857 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15995 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16022 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16105 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16249 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16281 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16294 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16310 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16311 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16313 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16325 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16338 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16345 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16349 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16360 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16566 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16583 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16748 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16766 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16769 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16793 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16813 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16820 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16845 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16858 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16924 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17037 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17072 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17085 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17115 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17137 | 1 | — | 0260-volume.js |
| shapeTo3d | 17139 | 7 | — | 0260-volume.js |
| buildVolume3d | 17146 | 143 | — | 0260-volume.js |
| volumeAuto | 17291 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17303 | 6 | — | 0260-volume.js |
| drawSphere | 17311 | 26 | — | 0260-volume.js |
| clearVolume | 17338 | 8 | — | 0260-volume.js |
| setVolumeShade | 17348 | 15 | — | 0260-volume.js |
| solidNow | 17371 | 7 | — | 0260-volume.js |
| showSolidValues | 17378 | 17 | — | 0260-volume.js |
| solidRefresh | 17396 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17401 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17408 | 30 | — | 0260-volume.js |
| volumeSetup | 17439 | 10 | — | 0260-volume.js |
| realRegion | 17459 | 10 | — | 0260-volume.js |
| findRealRegion | 17469 | 58 | — | 0260-volume.js |
| signChanges | 17528 | 9 | — | 0260-volume.js |
| polar | 17537 | 1 | — | 0260-volume.js |
| regionExpr | 17540 | 6 | — | 0260-volume.js |
| regionNumeric | 17548 | 10 | — | 0260-volume.js |
| regionDigits | 17559 | 1 | — | 0260-volume.js |
| regionExact | 17565 | 1 | — | 0260-volume.js |
| regionIntegral | 17568 | 9 | — | 0260-volume.js |
| aboutValue | 17578 | 1 | — | 0260-volume.js |
| computeVolume | 17581 | 32 | — | 0260-volume.js |
| encOffer | 17616 | 9 | — | 0260-volume.js |
| computeSurface | 17627 | 64 | — | 0260-volume.js |
| encD | 17714 | 1 | — | 0260-volume.js |
| encGrid | 17716 | 5 | — | 0260-volume.js |
| encParts | 17722 | 22 | — | 0260-volume.js |
| encEdge | 17746 | 14 | — | 0260-volume.js |
| nearSimples | 17761 | 12 | — | 0260-volume.js |
| nearSimple | 17773 | 1 | — | 0260-volume.js |
| shiftSq | 17775 | 1 | — | 0260-volume.js |
| encValues | 17777 | 1 | — | 0260-volume.js |
| encRound | 17779 | 39 | — | 0260-volume.js |
| encRect | 17820 | 33 | — | 0260-volume.js |
| encSum | 17855 | 28 | — | 0260-volume.js |
| encNumeric | 17885 | 6 | — | 0260-volume.js |
| encText | 17892 | 12 | — | 0260-volume.js |
| encExpr | 17906 | 13 | — | 0260-volume.js |
| encIntegral | 17921 | 20 | — | 0260-volume.js |
| encRegion | 17944 | 34 | — | 0260-volume.js |
| computeEnclosed | 17979 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18069 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18070 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18083 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18095 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18116 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18118 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18218 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18291 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18308 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18308 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18310 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18317 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18332 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18340 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18346 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18380 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18390 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18402 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18486 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18492 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18501 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18573 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18575 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18584 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18609 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18640 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18706 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18726 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18739 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18750 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18751 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18757 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18807 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18808 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18814 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18838 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18847 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18878 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18885 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18888 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18895 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18913 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18917 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18941 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18948 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18953 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18954 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19138 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19151 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19201 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19209 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19225 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19259 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19277 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19278 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19285 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19291 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19303 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19308 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19323 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19342 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19363 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19413 | 10 | — | 0290-3d-plot-1.js |
| labText | 19424 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19427 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19428 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19439 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19454 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19459 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19478 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19493 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19522 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19524 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19526 | 1 | — | 0290-3d-plot-1.js |
| digits | 19528 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19538 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19542 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19549 | 29 | — | 0290-3d-plot-1.js |
| digText | 19579 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19588 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19590 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19592 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19596 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19608 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19688 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19697 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19713 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19720 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19893 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19920 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19949 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19970 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19982 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19995 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20008 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20066 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20069 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20098 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20176 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20207 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20248 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20293 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20300 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20306 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20315 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20320 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20326 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20327 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20328 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20332 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20333 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20334 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20342 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20394 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20418 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20475 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20505 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20536 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20560 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20567 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20622 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20629 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20840 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20859 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20902 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20905 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20906 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20908 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20912 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20918 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21033 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21082 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21102 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21237 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21250 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21307 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21428 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21593 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21636 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21836 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21857 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21859 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21870 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21889 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21920 | 1 | — | 0310-3d-plot-3.js |
| pp | 21922 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21925 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21932 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21942 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21949 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21987 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22027 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22035 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22042 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22072 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22074 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22081 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22098 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22112 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22187 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22302 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22372 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22401 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22454 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22479 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22538 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22550 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22802 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22806 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23589 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23602 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23623 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23654 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23874 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23875 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23877 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23886 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23887 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23889 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23892 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23893 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23899 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23910 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23911 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23924 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23957 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23971 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23991 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24014 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24038 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24059 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24074 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24094 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24120 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24130 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24154 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24167 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24193 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24730 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24736 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24738 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24757 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24815 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24819 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24825 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24833 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24845 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25049 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25052 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25055 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25056 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25057 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25083 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25090 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25102 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25111 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25131 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25154 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25160 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25164 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25183 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25221 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25265 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25299 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25301 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25302 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25308 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25310 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25322 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25335 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25347 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25358 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25377 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25390 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25412 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25419 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25431 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25436 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25481 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25509 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25524 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25561 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25629 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25849 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25874 | 14 | — | 0380-user-definitions.js |
| noteNames | 25889 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25908 | 8 | — | 0380-user-definitions.js |
| noArgument | 25917 | 1 | — | 0380-user-definitions.js |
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
| memAdd | 26703 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26762 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26767 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26784 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26794 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26800 | 5 | — | 0420-what-is-new.js |
| closeNews | 26807 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26808 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26859 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26882 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26883 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26886 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26897 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26899 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26928 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26938 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26943 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26952 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27002 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27004 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27020 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27029 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27038 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27056 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27078 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27096 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27105 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27122 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27125 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27131 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27140 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27150 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27161 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27185 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27206 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27207 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27221 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27227 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27233 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27248 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27352 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27359 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27387 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27393 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27402 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27409 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27416 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27418 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27424 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27429 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27434 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27435 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27436 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27445 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27450 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27461 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27468 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27492 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27495 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27512 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27543 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27550 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27553 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27556 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27560 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27571 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27590 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27809 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27827 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27829 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27837 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27840 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27849 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27856 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27863 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27891 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27892 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27896 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27908 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27922 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27984 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28017 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28105 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28118 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28151 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28215 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28217 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28255 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28286 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28299 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28303 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28304 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28308 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28367 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28377 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28387 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28485 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28559 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28608 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28682 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28722 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28728 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28786 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28793 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28795 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28815 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28816 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28817 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28819 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28822 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28823 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28869 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28884 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28888 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28894 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28900 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28946 | 1 | — | 0450-conversion.js |
| fuelFrom | 28947 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28950 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28969 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28971 | 5 | — | 0460-statistics-1.js |
| statNum | 28977 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28992 | 5 | — | 0460-statistics-1.js |
| statVal | 29001 | 4 | — | 0460-statistics-1.js |
| statPlain | 29013 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29024 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29036 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29048 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29061 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29068 | 4 | — | 0460-statistics-1.js |
| statMedian | 29078 | 1 | — | 0460-statistics-1.js |
| statSum | 29082 | 5 | — | 0460-statistics-1.js |
| statOne | 29088 | 17 | — | 0460-statistics-1.js |
| allSame | 29108 | 1 | — | 0460-statistics-1.js |
| statLine | 29111 | 17 | — | 0460-statistics-1.js |
| statR2 | 29130 | 10 | — | 0460-statistics-1.js |
| statModels | 29141 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29260 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29273 | 20 | — | 0460-statistics-1.js |
| slipKey | 29321 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29323 | 155 | — | 0460-statistics-1.js |
| importDecode | 29493 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29510 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29531 | 7 | — | 0460-statistics-1.js |
| importParse | 29539 | 33 | — | 0460-statistics-1.js |
| importFailText | 29572 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29583 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29598 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29673 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29697 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29703 | 2 | — | 0460-statistics-1.js |
| noteWord | 29707 | 1 | — | 0460-statistics-1.js |
| noteUses | 29709 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29723 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30397 | 9 | — | 0460-statistics-1.js |
| DISTS | 30407 | 7 | — | 0460-statistics-1.js |
| distCheck | 30416 | 7 | — | 0460-statistics-1.js |
| distPdf | 30424 | 14 | — | 0460-statistics-1.js |
| distMoments | 30459 | 7 | — | 0470-statistics-2.js |
| distRange | 30466 | 8 | — | 0470-statistics-2.js |
| distExpr | 30480 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30497 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30540 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30568 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30584 | 8 | — | 0470-statistics-2.js |
| tickNum | 30592 | 1 | — | 0470-statistics-2.js |
| binStep | 30596 | 10 | — | 0470-statistics-2.js |
| statPoly | 30607 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30628 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30630 | 1 | — | 0470-statistics-2.js |
| statsNow | 30636 | 1 | — | 0470-statistics-2.js |
| statsWith | 30643 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30655 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30678 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30692 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31430 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31817 | 1 | — | 0480-tools-1.js |
| toolMatches | 31818 | 6 | — | 0480-tools-1.js |
| toolTexts | 31829 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31842 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31851 | 4 | — | 0480-tools-1.js |
| toolMoment | 31860 | 1 | — | 0480-tools-1.js |
| toolCopy | 31861 | 1 | — | 0480-tools-1.js |
| toolKeep | 31862 | 1 | — | 0480-tools-1.js |
| toolMemo | 31864 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31865 | 1 | — | 0480-tools-1.js |
| itApi | 31866 | 8 | — | 0480-tools-1.js |
| loadCAD | 31875 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31881 | 4 | — | 0480-tools-1.js |
| cadApi | 31885 | 12 | — | 0480-tools-1.js |
| openCAD | 31897 | 4 | — | 0480-tools-1.js |
| pickCad | 31903 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31928 | 8 | — | 0480-tools-1.js |
| cadArrived | 31936 | 26 | — | 0480-tools-1.js |
| loadAR | 31963 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31966 | 4 | — | 0480-tools-1.js |
| arApi | 31972 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31979 | 3 | — | 0480-tools-1.js |
| loadTech | 31985 | 4 | — | 0480-tools-1.js |
| jsonOf | 31989 | 1 | — | 0480-tools-1.js |
| techApi | 31990 | 23 | — | 0480-tools-1.js |
| openTech | 32013 | 3 | — | 0480-tools-1.js |
| addToolLine | 32018 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32032 | 1 | — | 0480-tools-1.js |
| itKindOf | 32037 | 15 | — | 0480-tools-1.js |
| itWork | 32052 | 4 | — | 0480-tools-1.js |
| itPreview | 32057 | 8 | — | 0480-tools-1.js |
| itCommit | 32066 | 8 | — | 0480-tools-1.js |
| updateItBand | 32077 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32093 | 3 | — | 0480-tools-1.js |
| useTool | 32096 | 11 | — | 0480-tools-1.js |
| toolRow | 32107 | 5 | — | 0480-tools-1.js |
| openTools | 32112 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32178 | 2 | — | 0480-tools-1.js |
| PV | 32181 | 23 | — | 0480-tools-1.js |
| PHYS | 32206 | 144 | — | 0480-tools-1.js |
| sigDigits | 32351 | 8 | — | 0480-tools-1.js |
| sigRound | 32361 | 13 | — | 0480-tools-1.js |
| unitShow | 32375 | 1 | — | 0480-tools-1.js |
| supNum | 32376 | 1 | — | 0480-tools-1.js |
| unitDim | 32379 | 8 | — | 0480-tools-1.js |
| physValue | 32389 | 15 | — | 0480-tools-1.js |
| physParse | 32405 | 6 | — | 0480-tools-1.js |
| physSolve | 32412 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32453 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32654 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32655 | 1 | — | 0480-tools-1.js |
| prRng | 32658 | 5 | — | 0480-tools-1.js |
| prGcd | 32663 | 1 | — | 0480-tools-1.js |
| prQ | 32664 | 1 | — | 0480-tools-1.js |
| prQtext | 32665 | 1 | — | 0480-tools-1.js |
| prPoly | 32668 | 9 | — | 0480-tools-1.js |
| prMake | 32678 | 75 | — | 0480-tools-1.js |
| prSteps | 32754 | 1 | — | 0480-tools-1.js |
| prAsk | 32755 | 6 | — | 0480-tools-1.js |
| prAnswer | 32762 | 8 | — | 0480-tools-1.js |
| prParts | 32771 | 7 | — | 0480-tools-1.js |
| prJudge | 32779 | 23 | — | 0480-tools-1.js |
| prHint | 32803 | 11 | — | 0480-tools-1.js |
| prRedo | 32814 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32815 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32816 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32820 | 2 | — | 0480-tools-1.js |
| prIsIT | 32822 | 1 | — | 0480-tools-1.js |
| prSub | 32823 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32824 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32825 | 76 | — | 0480-tools-1.js |
| prAskIT | 32901 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32927 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32939 | 18 | — | 0480-tools-1.js |
| prHintIT | 32958 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32986 | 32 | — | 0480-tools-1.js |
| itGoName | 33134 | 6 | — | 0490-tools-2.js |
| itGo | 33140 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33145 | 23 | — | 0490-tools-2.js |
| openITIndex | 33168 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33182 | 13 | — | 0490-tools-2.js |
| prPrint | 33195 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33205 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33315 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33399 | 1 | — | 0490-tools-2.js |
| cardOf | 33408 | 1 | — | 0490-tools-2.js |
| levelName | 33409 | 1 | — | 0490-tools-2.js |
| openLearn | 33410 | 30 | — | 0490-tools-2.js |
| cardGraph | 33441 | 34 | — | 0490-tools-2.js |
| cardExample | 33479 | 18 | — | 0490-tools-2.js |
| cardSection | 33497 | 1 | — | 0490-tools-2.js |
| symLearned | 33514 | 1 | — | 0490-tools-2.js |
| symDictInto | 33515 | 26 | — | 0490-tools-2.js |
| symExample | 33545 | 7 | — | 0490-tools-2.js |
| symSlider | 33553 | 25 | — | 0490-tools-2.js |
| openSymCard | 33579 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33606 | 33 | — | 0490-tools-2.js |
| openCard | 33640 | 34 | — | 0490-tools-2.js |
| autoArgs | 33675 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33685 | 27 | — | 0490-tools-2.js |
| keyWhere | 33716 | 8 | — | 0490-tools-2.js |
| howShown | 33724 | 1 | — | 0490-tools-2.js |
| howGo | 33725 | 1 | — | 0490-tools-2.js |
| howRow | 33726 | 9 | — | 0490-tools-2.js |
| cardForLine | 33736 | 24 | — | 0490-tools-2.js |
| cardKeys | 33761 | 1 | — | 0490-tools-2.js |
| cardHow | 33766 | 7 | — | 0490-tools-2.js |
| lsE | 33774 | 1 | — | 0490-tools-2.js |
| lsS | 33775 | 1 | — | 0490-tools-2.js |
| ownText | 33777 | 1 | — | 0490-tools-2.js |
| lessonFill | 33788 | 10 | — | 0490-tools-2.js |
| prHow | 33800 | 1 | — | 0490-tools-2.js |
| unitSheet | 33803 | 10 | — | 0490-tools-2.js |
| newestLine | 33816 | 1 | — | 0490-tools-2.js |
| openToolId | 33817 | 1 | — | 0490-tools-2.js |
| open3dTry | 33818 | 7 | — | 0490-tools-2.js |
| needLine | 33825 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33826 | 36 | — | 0490-tools-2.js |
| openAppCard | 33862 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33881 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33886 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33894 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33906 | 8 | — | 0500-lists.js |
| openLists | 33914 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33924 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33991 | 2 | — | 0510-result-actions.js |
| copyActs | 33993 | 1 | — | 0510-result-actions.js |
| valueSheet | 33994 | 6 | — | 0510-result-actions.js |
| resultSheet | 34008 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34021 | 7 | — | 0510-result-actions.js |
| keepResult | 34035 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34208 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34413 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34450 | 11 | — | 0520-settings.js |
| fitBar | 34467 | 8 | — | 0520-settings.js |
| fitEntry | 34489 | 12 | — | 0520-settings.js |
| fieldInSight | 34502 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34512 | 10 | — | 0520-settings.js |
| precisionSheet | 34523 | 14 | — | 0520-settings.js |
| cycle | 34537 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34563 | 5 | — | 0530-about.js |
| shareApp | 34569 | 6 | — | 0530-about.js |
| sendFeedback | 34577 | 9 | — | 0530-about.js |
| openAbout | 34586 | 51 | — | 0530-about.js |
| loadLicenses | 34638 | 10 | — | 0530-about.js |
| openLicenses | 34648 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34678 | 1 | — | 0540-pro.js |
| proPrompt | 34684 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34721 | 5 | — | 0540-pro.js |
| openTerms | 34729 | 1 | — | 0540-pro.js |
| cautionLine | 34735 | 4 | — | 0540-pro.js |
| joinSentences | 34740 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34745 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34757 | 1 | — | 0540-pro.js |
| PRO_LINE | 34759 | 24 | — | 0540-pro.js |
| PRO_INFO | 34784 | 32 | — | 0540-pro.js |
| proFeatures | 34820 | 7 | — | 0540-pro.js |
| proIco | 34850 | 6 | — | 0540-pro.js |
| freeFeatures | 34857 | 6 | — | 0540-pro.js |
| openPro | 34863 | 7 | — | 0540-pro.js |
| proStrip | 34874 | 18 | — | 0540-pro.js |
| fillPro | 34892 | 78 | — | 0540-pro.js |
| buyPro | 34970 | 4 | — | 0540-pro.js |
| restorePro | 34974 | 5 | — | 0540-pro.js |
| proChanged | 34980 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34996 | 30 | — | 0550-export.js |
| plainNumber | 35031 | 4 | — | 0550-export.js |
| clearHistImport | 35043 | 4 | histImport | 0550-export.js |
| importHistory | 35047 | 6 | histImport | 0550-export.js |
| csvContext | 35068 | 6 | — | 0550-export.js |
| readContext | 35074 | 13 | — | 0550-export.js |
| mapSnapshot | 35087 | 1 | — | 0550-export.js |
| fitFormOk | 35092 | 1 | — | 0550-export.js |
| histArith | 35093 | 1 | — | 0550-export.js |
| histValueOk | 35094 | 1 | — | 0550-export.js |
| saysExact | 35097 | 1 | — | 0550-export.js |
| keptValueOk | 35098 | 1 | — | 0550-export.js |
| histDec | 35106 | 1 | — | 0550-export.js |
| histKindCell | 35114 | 1 | — | 0550-export.js |
| histValueCell | 35121 | 1 | — | 0550-export.js |
| histSolFits | 35124 | 9 | — | 0550-export.js |
| histValueFits | 35136 | 21 | — | 0550-export.js |
| histToolFromFile | 35161 | 15 | — | 0550-export.js |
| withZeros | 35178 | 1 | — | 0550-export.js |
| histKeyExpr | 35179 | 1 | — | 0550-export.js |
| histFromComma | 35181 | 7 | — | 0550-export.js |
| histFromFile | 35192 | 6 | — | 0550-export.js |
| histExprFromFile | 35201 | 4 | — | 0550-export.js |
| histMinute | 35207 | 1 | — | 0550-export.js |
| histFileSame | 35220 | 23 | — | 0550-export.js |
| histAnswerKey | 35246 | 6 | — | 0550-export.js |
| histSameLine | 35255 | 2 | — | 0550-export.js |
| renumberRead | 35261 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35276 | 6 | — | 0550-export.js |
| parseHistoryFile | 35283 | 91 | — | 0550-export.js |
| histCsvKey | 35399 | 1 | — | 0550-export.js |
| readHistoryFile | 35408 | 85 | histPinned | 0550-export.js |
| historyFileText | 35497 | 1 | — | 0550-export.js |
| exportHistory | 35500 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35531 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35536 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35544 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35554 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35560 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35569 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35587 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35617 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35640 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35647 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35682 | 7 | — | 0570-back-pause.js |
| resetKeys | 35693 | 5 | — | 0570-back-pause.js |
| resetSheet | 35698 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35723 | 12 | — | 0570-back-pause.js |
| undoReady | 35737 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35741 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35743 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35746 | 7 | — | 0570-back-pause.js |
| resetAll | 35753 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35783 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35792 | 23 | — | 0570-back-pause.js |
| defsOf | 35815 | 1 | — | 0570-back-pause.js |
| namesGone | 35817 | 10 | — | 0570-back-pause.js |
| putBackLater | 35830 | 7 | — | 0570-back-pause.js |
| lostSheet | 35839 | 10 | — | 0570-back-pause.js |
| resetUndo | 35849 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35910 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35919 | 4 | — | 0570-back-pause.js |
| plainObj | 35923 | 1 | — | 0570-back-pause.js |
| keptInner | 35925 | 1 | — | 0570-back-pause.js |
| nameOk | 35927 | 1 | — | 0570-back-pause.js |
| textOk | 35928 | 1 | — | 0570-back-pause.js |
| defVarOk | 35929 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35930 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35933 | 2 | — | 0570-back-pause.js |
| backupValue | 35936 | 57 | — | 0570-back-pause.js |
| backupCheck | 35996 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36045 | 4 | — | 0570-back-pause.js |
| utf8Size | 36070 | 10 | — | 0570-back-pause.js |
| megabytes | 36080 | 1 | — | 0570-back-pause.js |
| groupedInt | 36081 | 1 | — | 0570-back-pause.js |
| backupOver | 36083 | 35 | — | 0570-back-pause.js |
| backupData | 36119 | 24 | — | 0570-back-pause.js |
| backupExport | 36143 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36180 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36194 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36212 | 13 | — | 0570-back-pause.js |
| backupArrived | 36226 | 7 | — | 0570-back-pause.js |
| backupSheet | 36234 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36264 | 1 | — | 0570-back-pause.js |
| defineEach | 36266 | 12 | — | 0570-back-pause.js |
| backupApply | 36278 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36329 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36330 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36363 | 3 | — | 0580-boot.js |
| activeSkin | 36366 | 1 | — | 0580-boot.js |
| skinFace | 36368 | 6 | — | 0580-boot.js |
| openSettingAt | 36375 | 8 | — | 0580-boot.js |
| openThemes | 36384 | 5 | — | 0580-boot.js |
| closeSkinTip | 36394 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36395 | 21 | skinTip | 0580-boot.js |
| tellBars | 36419 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36429 | 7 | — | 0580-boot.js |
| addKeyHint | 36437 | 4 | — | 0580-boot.js |
| syncKeyHints | 36441 | 6 | — | 0580-boot.js |
| fitKeyHints | 36449 | 13 | — | 0580-boot.js |
| applyTheme | 36463 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36494 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36518 | 20 | — | 0580-boot.js |
| chooseLanguage | 36541 | 5 | — | 0580-boot.js |
| langAutoLabel | 36547 | 5 | — | 0580-boot.js |
| langAutoNote | 36552 | 1 | — | 0580-boot.js |
| setLanguage | 36553 | 25 | — | 0580-boot.js |
| boot | 36602 | 28 | — | 0580-boot.js |
| startupMark | 36635 | 8 | — | 0580-boot.js |
| startEngine | 36643 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
