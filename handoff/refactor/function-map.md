# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,655、ページの関数の一番上の関数 1,622、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22772 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30658 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29689 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24159 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5038 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22516 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25595 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27556 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13395 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34174 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16326 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24811 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21602 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32419 | 193 | tools | 0480-tools-1.js |
| openWhole | 8782 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18920 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31396 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20595 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19686 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16549 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21394 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29289 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11133 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32172 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17112 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25948 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16071 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4514 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15823 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14098 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11296 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1725 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2717 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27790 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10512 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1732 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2222 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2458 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26118 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7911 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2682 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26246 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29562 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1729 | 47 | 2 | keepLine, releaseKept |
| histSel | 1707 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1734 | 7 | 2 | liveCell, liveCellOff |
| page | 2016 | 7 | 2 | setPage, settingsChanged |
| sugData | 12216 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1709 | 5 | 2 | memAdd, memOp |
| backupTip | 36283 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1707 | 4 | 2 | closeNews, showNews |
| fromBand | 1735 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5004 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5004 | 3 | 2 | commit, commitWork |
| skinTip | 36348 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1707 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1734 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1805 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1733 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5004 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11673 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12216 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34995 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26994 | 4 | 1 | digitsMark |
| histReveal | 1738 | 3 | 1 | revealHistLine |
| pinch | 1865 | 3 | 1 | bindPinch |
| engineName | 34508 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1733 | 2 | 1 | showPreview |
| progEl | 2394 | 2 | 1 | progBand |
| previewTimer | 3291 | 2 | 1 | exprChanged |
| busyTimer | 5004 | 2 | 1 | commitWork |
| flashTimer | 5321 | 2 | 1 | flashRecorded |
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
| commitWork | 5038 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5315 | 1 | — | 0100-giac-1.js |
| keptStale | 5316 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5318 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5322 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5329 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5375 | 19 | — | 0100-giac-1.js |
| releaseKept | 5396 | 31 | kept | 0100-giac-1.js |
| keptCut | 5433 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5484 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5508 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5518 | 16 | — | 0100-giac-1.js |
| definitionMade | 5534 | 24 | — | 0100-giac-1.js |
| setInput | 5558 | 11 | — | 0100-giac-1.js |
| hasAns | 5575 | 1 | — | 0110-giac-2.js |
| ansResolved | 5576 | 14 | — | 0110-giac-2.js |
| ansAgain | 5595 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5619 | 7 | — | 0110-giac-2.js |
| announce | 5651 | 7 | — | 0110-giac-2.js |
| formBoxes | 5684 | 1 | — | 0110-giac-2.js |
| cfRow | 5686 | 1 | — | 0110-giac-2.js |
| cfCol | 5687 | 1 | — | 0110-giac-2.js |
| cfOp | 5688 | 1 | — | 0110-giac-2.js |
| cfBig | 5689 | 1 | — | 0110-giac-2.js |
| cfT | 5690 | 1 | — | 0110-giac-2.js |
| cfLbl | 5691 | 1 | — | 0110-giac-2.js |
| textWidth | 5791 | 1 | — | 0110-giac-2.js |
| cfTeX | 5793 | 1 | — | 0110-giac-2.js |
| renderTeX | 5794 | 4 | — | 0110-giac-2.js |
| scanBox | 5802 | 11 | — | 0110-giac-2.js |
| boxText | 5814 | 5 | — | 0110-giac-2.js |
| isName | 5819 | 1 | — | 0110-giac-2.js |
| asUnknown | 5822 | 5 | — | 0110-giac-2.js |
| formUnknown | 5830 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5832 | 9 | — | 0110-giac-2.js |
| formVar | 5842 | 5 | — | 0110-giac-2.js |
| formValue | 5847 | 10 | — | 0110-giac-2.js |
| eqNames | 5858 | 4 | — | 0110-giac-2.js |
| countEq | 5862 | 1 | — | 0110-giac-2.js |
| formProblems | 5864 | 36 | — | 0110-giac-2.js |
| formMissing | 5901 | 9 | — | 0110-giac-2.js |
| openForm | 5911 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6034 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6096 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6120 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6170 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6174 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6209 | 7 | — | 0110-giac-2.js |
| showCellPos | 6216 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6221 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6249 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6259 | 1 | — | 0110-giac-2.js |
| buildEquations | 6260 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6294 | 2 | — | 0110-giac-2.js |
| removeEquation | 6296 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6307 | 6 | — | 0110-giac-2.js |
| eqSide | 6314 | 5 | — | 0110-giac-2.js |
| solveExpr | 6319 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6333 | 4 | — | 0110-giac-2.js |
| closeForm | 6337 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6349 | 4 | — | 0110-giac-2.js |
| focusBox | 6356 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6365 | 11 | — | 0110-giac-2.js |
| formEnter | 6379 | 17 | — | 0110-giac-2.js |
| formChanged | 6396 | 68 | — | 0110-giac-2.js |
| revealResult | 6468 | 14 | — | 0110-giac-2.js |
| formInsert | 6483 | 17 | — | 0110-giac-2.js |
| formCalculate | 6500 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6533 | 8 | — | 0110-giac-2.js |
| formRestore | 6541 | 8 | — | 0110-giac-2.js |
| formRemember | 6550 | 19 | — | 0110-giac-2.js |
| keepDraft | 6572 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6577 | 5 | — | 0110-giac-2.js |
| formStep | 6583 | 14 | — | 0110-giac-2.js |
| formClear | 6597 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6608 | 23 | — | 0110-giac-2.js |
| matrixCells | 6632 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6642 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6655 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6672 | 11 | — | 0110-giac-2.js |
| pasteValue | 6685 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6693 | 10 | — | 0110-giac-2.js |
| pastedValues | 6704 | 12 | — | 0110-giac-2.js |
| pasteText | 6718 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6724 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6791 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6800 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6829 | 27 | — | 0110-giac-2.js |
| parseBlock | 6856 | 17 | — | 0110-giac-2.js |
| formPaste | 6873 | 42 | — | 0110-giac-2.js |
| splitTop | 6917 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6928 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6971 | 9 | — | 0110-giac-2.js |
| hasX | 6986 | 1 | — | 0110-giac-2.js |
| r6 | 6987 | 1 | — | 0110-giac-2.js |
| eqVars | 6988 | 4 | — | 0110-giac-2.js |
| formGraphable | 6992 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7012 | 12 | — | 0110-giac-2.js |
| around | 7024 | 1 | — | 0110-giac-2.js |
| pairText | 7025 | 1 | — | 0110-giac-2.js |
| formGraph | 7026 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7110 | 11 | — | 0120-giac-3.js |
| plotSystem | 7122 | 15 | — | 0120-giac-3.js |
| matrixRows | 7148 | 15 | — | 0120-giac-3.js |
| graphRoute | 7163 | 39 | — | 0120-giac-3.js |
| graphOf | 7202 | 23 | — | 0120-giac-3.js |
| graphLabel | 7226 | 2 | — | 0120-giac-3.js |
| plottable | 7233 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7242 | 1 | — | 0120-giac-3.js |
| beforeClose | 7244 | 4 | — | 0120-giac-3.js |
| selectBox | 7250 | 17 | — | 0120-giac-3.js |
| firstPart | 7269 | 1 | — | 0120-giac-3.js |
| referenceParts | 7283 | 1 | — | 0120-giac-3.js |
| referenceText | 7284 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7285 | 1 | — | 0120-giac-3.js |
| lineRefs | 7287 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7288 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7315 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7322 | 20 | — | 0120-giac-3.js |
| putAns | 7345 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7356 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7358 | 1 | — | 0120-giac-3.js |
| hasConstant | 7389 | 4 | — | 0120-giac-3.js |
| rowValue | 7394 | 9 | — | 0120-giac-3.js |
| insertText | 7406 | 1 | — | 0120-giac-3.js |
| wrapValue | 7407 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7410 | 7 | — | 0120-giac-3.js |
| roundHowText | 7418 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7424 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7430 | 1 | — | 0120-giac-3.js |
| sureZeros | 7435 | 5 | — | 0120-giac-3.js |
| farFrom | 7441 | 8 | — | 0120-giac-3.js |
| halfUlp | 7450 | 1 | — | 0120-giac-3.js |
| keptValue | 7458 | 8 | — | 0120-giac-3.js |
| applyUnc | 7468 | 1 | — | 0120-giac-3.js |
| settlePM | 7473 | 1 | — | 0120-giac-3.js |
| settleUnc | 7478 | 22 | — | 0120-giac-3.js |
| pmRight | 7517 | 1 | — | 0120-giac-3.js |
| lossKind | 7518 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7533 | 1 | — | 0120-giac-3.js |
| lossFound | 7536 | 18 | — | 0120-giac-3.js |
| settleLoss | 7556 | 34 | — | 0120-giac-3.js |
| lossPreview | 7592 | 6 | — | 0120-giac-3.js |
| decParts | 7600 | 1 | — | 0120-giac-3.js |
| sigDigits | 7602 | 1 | — | 0120-giac-3.js |
| roundSig | 7604 | 1 | — | 0120-giac-3.js |
| decAgree | 7606 | 1 | — | 0120-giac-3.js |
| curPrecision | 7608 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7612 | 1 | — | 0120-giac-3.js |
| ansBack | 7628 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7646 | 1 | — | 0120-giac-3.js |
| bigGet | 7652 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7655 | 1 | — | 0120-giac-3.js |
| bigTried | 7656 | 1 | — | 0120-giac-3.js |
| hpGet | 7657 | 1 | — | 0120-giac-3.js |
| selUnc | 7661 | 5 | — | 0120-giac-3.js |
| lineUsable | 7667 | 1 | — | 0120-giac-3.js |
| refApprox | 7669 | 6 | — | 0120-giac-3.js |
| refineRefs | 7679 | 36 | — | 0120-giac-3.js |
| askExact | 7721 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7729 | 10 | — | 0120-giac-3.js |
| knowSure | 7741 | 26 | — | 0120-giac-3.js |
| sureRefs | 7768 | 1 | — | 0120-giac-3.js |
| lineAgain | 7774 | 1 | — | 0120-giac-3.js |
| ungrouped | 7775 | 1 | — | 0120-giac-3.js |
| bigExact | 7776 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7817 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7829 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7835 | 4 | — | 0120-giac-3.js |
| insertResult | 7840 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7878 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7887 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7889 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7895 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7896 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7904 | 1 | — | 0120-giac-3.js |
| renderHistory | 7912 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7951 | 4 | — | 0120-giac-3.js |
| drawOlder | 7955 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7970 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7974 | 12 | — | 0120-giac-3.js |
| historyItem | 7987 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8050 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8076 | 16 | — | 0120-giac-3.js |
| oneItems | 8098 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8099 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8100 | 11 | — | 0120-giac-3.js |
| oneLines | 8111 | 14 | — | 0120-giac-3.js |
| edgeFade | 8127 | 6 | — | 0120-giac-3.js |
| fadeSel | 8137 | 1 | — | 0120-giac-3.js |
| fadesIn | 8138 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8151 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8160 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8186 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8237 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8238 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8246 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8280 | 93 | — | 0120-giac-3.js |
| functionOfX | 8376 | 8 | — | 0120-giac-3.js |
| outerParens | 8385 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8404 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8463 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8473 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8483 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8496 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8500 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8512 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8514 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8527 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8530 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8550 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8556 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8557 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8564 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8594 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8595 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8599 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8617 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8735 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8782 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8968 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9030 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9062 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9083 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10197 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10211 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10214 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10220 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10221 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10238 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10242 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10243 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10255 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10265 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10327 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10367 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10496 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10538 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10545 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10546 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10558 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10559 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10560 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10561 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10567 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10593 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10601 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10667 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10709 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10718 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10727 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10736 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10746 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10760 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10776 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10781 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10793 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10794 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10796 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10799 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10805 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10818 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10819 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10821 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10828 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10846 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10857 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10862 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10876 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10892 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10906 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10907 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10956 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10958 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11001 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11019 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11027 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11048 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11049 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11062 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11078 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11112 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11128 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11133 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11288 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11297 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11315 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11324 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11345 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11351 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11372 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11378 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11388 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11403 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11435 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11440 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11479 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11508 | 17 | — | 0150-a-line-of-the.js |
| panel | 11527 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11572 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11645 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11653 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11674 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11679 | 14 | — | 0160-examples.js |
| runStarter | 11693 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11703 | 1 | — | 0160-examples.js |
| useExample | 11845 | 5 | — | 0160-examples.js |
| openExamples | 11850 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11884 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11919 | 7 | — | 0170-catalogs.js |
| catName | 11963 | 1 | — | 0170-catalogs.js |
| openCatalog | 12082 | 73 | — | 0170-catalogs.js |
| catalogRow | 12155 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12189 | 11 | — | 0170-catalogs.js |
| useItem | 12200 | 5 | — | 0170-catalogs.js |
| unitText | 12242 | 5 | — | 0170-catalogs.js |
| loadSugData | 12247 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12254 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12282 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12298 | 15 | — | 0170-catalogs.js |
| unitsIn | 12315 | 14 | — | 0170-catalogs.js |
| unitNote | 12329 | 1 | — | 0170-catalogs.js |
| conversionChips | 12364 | 13 | — | 0170-catalogs.js |
| nameChips | 12379 | 40 | — | 0170-catalogs.js |
| unitCategory | 12420 | 4 | — | 0170-catalogs.js |
| showSuggest | 12424 | 11 | — | 0170-catalogs.js |
| applySuggest | 12436 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12457 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12499 | 62 | — | 0170-catalogs.js |
| argContext | 12566 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12584 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12620 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12648 | 1 | — | 0180-plot.js |
| topParts | 12650 | 12 | — | 0180-plot.js |
| topEquals | 12663 | 9 | — | 0180-plot.js |
| polarText | 12673 | 1 | — | 0180-plot.js |
| lineItems | 12675 | 28 | — | 0180-plot.js |
| equal2dKey | 12707 | 1 | — | 0180-plot.js |
| equal2dFor | 12708 | 9 | — | 0180-plot.js |
| plotItems | 12717 | 7 | — | 0180-plot.js |
| itemDefines | 12727 | 1 | — | 0180-plot.js |
| boxKind | 12742 | 1 | — | 0180-plot.js |
| tRange | 12744 | 1 | — | 0180-plot.js |
| sampleCurve | 12746 | 27 | — | 0180-plot.js |
| marchCells | 12775 | 48 | — | 0180-plot.js |
| gridAxis | 12823 | 1 | — | 0180-plot.js |
| computeImplicit | 12825 | 50 | — | 0180-plot.js |
| implicitWindow | 12876 | 8 | — | 0180-plot.js |
| shownExpr | 12887 | 1 | — | 0180-plot.js |
| setItems | 12888 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12928 | 1 | — | 0190-sliders.js |
| sliderLetters | 12930 | 10 | — | 0190-sliders.js |
| withSliders | 12941 | 8 | — | 0190-sliders.js |
| sliderOf | 12952 | 9 | — | 0190-sliders.js |
| sliderSet | 12961 | 5 | — | 0190-sliders.js |
| sliderValues | 12966 | 5 | — | 0190-sliders.js |
| sliderShown | 12971 | 1 | — | 0190-sliders.js |
| sliderBox | 12974 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13102 | 22 | — | 0190-sliders.js |
| sliderGif | 13126 | 39 | — | 0190-sliders.js |
| frameWithBand | 13166 | 12 | — | 0190-sliders.js |
| closedCurve | 13180 | 6 | — | 0190-sliders.js |
| selfCrossings | 13192 | 35 | — | 0190-sliders.js |
| crossesItself | 13227 | 38 | — | 0190-sliders.js |
| overlapShare | 13268 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13304 | 1 | — | 0190-sliders.js |
| curveValue | 13305 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13321 | 23 | — | 0190-sliders.js |
| computeCurves | 13344 | 12 | — | 0190-sliders.js |
| curvesBox | 13357 | 8 | — | 0190-sliders.js |
| drawCurves | 13365 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13385 | 10 | — | 0190-sliders.js |
| openPlot | 13395 | 207 | — | 0190-sliders.js |
| openPlotWith | 13610 | 30 | — | 0190-sliders.js |
| askEngine | 13645 | 4 | — | 0190-sliders.js |
| askNumber | 13654 | 4 | — | 0190-sliders.js |
| askText | 13660 | 1 | — | 0190-sliders.js |
| withoutC | 13664 | 8 | — | 0190-sliders.js |
| applyPending | 13673 | 45 | — | 0190-sliders.js |
| compute | 13718 | 98 | — | 0190-sliders.js |
| autoView | 13816 | 50 | — | 0190-sliders.js |
| ctlRoom | 13867 | 4 | — | 0190-sliders.js |
| withoutRoom | 13872 | 5 | — | 0190-sliders.js |
| gifRoom | 13878 | 5 | — | 0190-sliders.js |
| niceStep | 13883 | 6 | — | 0190-sliders.js |
| engineNum | 13891 | 3 | — | 0190-sliders.js |
| fmt | 13895 | 7 | — | 0190-sliders.js |
| gridValues | 13904 | 8 | — | 0190-sliders.js |
| viewOk | 13913 | 4 | — | 0190-sliders.js |
| draw | 13917 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14028 | 27 | — | 0190-sliders.js |
| shortValue | 14057 | 10 | — | 0190-sliders.js |
| zoom | 14067 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14098 | 134 | — | 0190-sliders.js |
| showPoint | 14232 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14258 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14306 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14307 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14312 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14328 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14332 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14333 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14348 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14377 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14387 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14408 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14471 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14482 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14493 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14503 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14529 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14545 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14566 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14573 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14580 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14599 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14617 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14619 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14632 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14659 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14661 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14666 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14679 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14687 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14689 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14709 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14732 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14738 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14745 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14764 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14795 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14807 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14820 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14822 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14827 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14833 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14834 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14836 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14837 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14844 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14855 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14883 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14951 | 62 | — | 0230-area.js |
| syncAreaBox | 15014 | 8 | — | 0230-area.js |
| setAreaOpen | 15024 | 11 | — | 0230-area.js |
| revToggled | 15037 | 11 | — | 0230-area.js |
| revFailed | 15056 | 6 | — | 0230-area.js |
| revLit | 15062 | 1 | — | 0230-area.js |
| revTo3d | 15063 | 25 | — | 0230-area.js |
| revHint | 15090 | 13 | — | 0230-area.js |
| revReady | 15105 | 7 | — | 0230-area.js |
| buildShapes | 15116 | 27 | — | 0230-area.js |
| buildShapes2d | 15143 | 1 | — | 0230-area.js |
| drawShape2d | 15146 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15158 | 23 | — | 0230-area.js |
| areaG | 15181 | 1 | — | 0230-area.js |
| areaTyped | 15185 | 1 | — | 0230-area.js |
| areaPairChanged | 15186 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15258 | 16 | — | 0230-area.js |
| findCrossings | 15278 | 35 | — | 0230-area.js |
| crossingsOver | 15316 | 12 | — | 0230-area.js |
| niceNumber | 15330 | 14 | — | 0230-area.js |
| short | 15344 | 1 | — | 0230-area.js |
| numberPart | 15346 | 4 | — | 0230-area.js |
| splitRoots | 15351 | 8 | — | 0230-area.js |
| computeArea | 15362 | 11 | — | 0230-area.js |
| areaNotDrawn | 15374 | 10 | — | 0230-area.js |
| areaKey | 15385 | 4 | — | 0230-area.js |
| showAreaMode | 15389 | 7 | — | 0230-area.js |
| setAreaMode | 15396 | 11 | — | 0230-area.js |
| revealArea | 15408 | 9 | — | 0230-area.js |
| computeAreaOnly | 15418 | 75 | — | 0230-area.js |
| seriesY | 15495 | 11 | — | 0230-area.js |
| drawArea | 15506 | 88 | — | 0230-area.js |
| fmtK | 15595 | 5 | — | 0230-area.js |
| revState | 15601 | 4 | — | 0230-area.js |
| revUndoable | 15605 | 12 | — | 0230-area.js |
| revRestore | 15617 | 7 | — | 0230-area.js |
| revOpen | 15625 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15644 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15645 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15647 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15652 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15664 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15667 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15682 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15716 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15723 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15731 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15752 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15762 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15766 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15821 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15823 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15961 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15988 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16071 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16215 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16247 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16260 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16276 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16277 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16279 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16291 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16304 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16311 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16315 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16326 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16532 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16549 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16714 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16732 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16735 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16759 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16779 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16786 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16811 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16824 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16890 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17003 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17038 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17051 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17081 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17103 | 1 | — | 0260-volume.js |
| shapeTo3d | 17105 | 7 | — | 0260-volume.js |
| buildVolume3d | 17112 | 143 | — | 0260-volume.js |
| volumeAuto | 17257 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17269 | 6 | — | 0260-volume.js |
| drawSphere | 17277 | 26 | — | 0260-volume.js |
| clearVolume | 17304 | 8 | — | 0260-volume.js |
| setVolumeShade | 17314 | 15 | — | 0260-volume.js |
| solidNow | 17337 | 7 | — | 0260-volume.js |
| showSolidValues | 17344 | 17 | — | 0260-volume.js |
| solidRefresh | 17362 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17367 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17374 | 30 | — | 0260-volume.js |
| volumeSetup | 17405 | 10 | — | 0260-volume.js |
| realRegion | 17425 | 10 | — | 0260-volume.js |
| findRealRegion | 17435 | 58 | — | 0260-volume.js |
| signChanges | 17494 | 9 | — | 0260-volume.js |
| polar | 17503 | 1 | — | 0260-volume.js |
| regionExpr | 17506 | 6 | — | 0260-volume.js |
| regionNumeric | 17514 | 10 | — | 0260-volume.js |
| regionDigits | 17525 | 1 | — | 0260-volume.js |
| regionExact | 17531 | 1 | — | 0260-volume.js |
| regionIntegral | 17534 | 9 | — | 0260-volume.js |
| aboutValue | 17544 | 1 | — | 0260-volume.js |
| computeVolume | 17547 | 32 | — | 0260-volume.js |
| encOffer | 17582 | 9 | — | 0260-volume.js |
| computeSurface | 17593 | 64 | — | 0260-volume.js |
| encD | 17680 | 1 | — | 0260-volume.js |
| encGrid | 17682 | 5 | — | 0260-volume.js |
| encParts | 17688 | 22 | — | 0260-volume.js |
| encEdge | 17712 | 14 | — | 0260-volume.js |
| nearSimples | 17727 | 12 | — | 0260-volume.js |
| nearSimple | 17739 | 1 | — | 0260-volume.js |
| shiftSq | 17741 | 1 | — | 0260-volume.js |
| encValues | 17743 | 1 | — | 0260-volume.js |
| encRound | 17745 | 39 | — | 0260-volume.js |
| encRect | 17786 | 33 | — | 0260-volume.js |
| encSum | 17821 | 28 | — | 0260-volume.js |
| encNumeric | 17851 | 6 | — | 0260-volume.js |
| encText | 17858 | 12 | — | 0260-volume.js |
| encExpr | 17872 | 13 | — | 0260-volume.js |
| encIntegral | 17887 | 20 | — | 0260-volume.js |
| encRegion | 17910 | 34 | — | 0260-volume.js |
| computeEnclosed | 17945 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18035 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18036 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18049 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18061 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18082 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18084 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18184 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18257 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18274 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18274 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18276 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18283 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18298 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18306 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18312 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18346 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18356 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18368 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18452 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18458 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18467 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18539 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18541 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18550 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18575 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18606 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18672 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18692 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18705 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18716 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18717 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18723 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18773 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18774 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18780 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18804 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18813 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18844 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18851 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18854 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18861 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18879 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18883 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18907 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18914 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18919 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18920 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19104 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19117 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19167 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19175 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19191 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19225 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19243 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19244 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19251 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19257 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19269 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19274 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19289 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19308 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19329 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19379 | 10 | — | 0290-3d-plot-1.js |
| labText | 19390 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19393 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19394 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19405 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19420 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19425 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19444 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19459 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19488 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19490 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19492 | 1 | — | 0290-3d-plot-1.js |
| digits | 19494 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19504 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19508 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19515 | 29 | — | 0290-3d-plot-1.js |
| digText | 19545 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19554 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19556 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19558 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19562 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19574 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19654 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19663 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19679 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19686 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19859 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19886 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19915 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19936 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19948 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19961 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19974 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20032 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20035 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20064 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20142 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20173 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20214 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20259 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20266 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20272 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20281 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20286 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20292 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20293 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20294 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20298 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20299 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20300 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20308 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20360 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20384 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20441 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20471 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20502 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20526 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20533 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20588 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20595 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20806 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20825 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20868 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20871 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20872 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20874 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20878 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20884 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20999 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21048 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21068 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21203 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21216 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21273 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21394 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21559 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21602 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21802 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21823 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21825 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21836 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21855 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21886 | 1 | — | 0310-3d-plot-3.js |
| pp | 21888 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21891 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21898 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21908 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21915 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21953 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21993 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22001 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22008 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22038 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22040 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22047 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22064 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22078 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22153 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22268 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22338 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22367 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22420 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22445 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22504 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22516 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22768 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22772 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23555 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23568 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23589 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23620 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23840 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23841 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23843 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23852 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23853 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23859 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23865 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23876 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23877 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23890 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23923 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23937 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23957 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23980 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24004 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24025 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24040 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24060 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24086 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24096 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24120 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24133 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24159 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24696 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24702 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24704 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24723 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24781 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24785 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24791 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24799 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24811 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25015 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25018 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25021 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25022 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25023 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25049 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25056 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25068 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25077 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25097 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25120 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25126 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25130 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25149 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25187 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25231 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25265 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25267 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25268 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25274 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25276 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25288 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25301 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25313 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25324 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25343 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25356 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25378 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25385 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25397 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25402 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25447 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25475 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25490 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25527 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25595 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25815 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25840 | 14 | — | 0380-user-definitions.js |
| noteNames | 25855 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25874 | 8 | — | 0380-user-definitions.js |
| noArgument | 25883 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25884 | 27 | — | 0380-user-definitions.js |
| renameDef | 25915 | 9 | — | 0380-user-definitions.js |
| defsNow | 25925 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25931 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25947 | 1 | — | 0380-user-definitions.js |
| openDefs | 25948 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26092 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26100 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26119 | 9 | — | 0390-exchange-rates.js |
| openRates | 26128 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26162 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26172 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26173 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26182 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26193 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26203 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26247 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26268 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26280 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26293 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26306 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26307 | 28 | — | 0400-history-search-selection.js |
| selKey | 26340 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26341 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26365 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26390 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26398 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26427 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26435 | 12 | — | 0400-history-search-selection.js |
| selMore | 26447 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26520 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26525 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26537 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26538 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26554 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26563 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26588 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26613 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26627 | 7 | — | 0410-memory-keys.js |
| showMemory | 26634 | 9 | — | 0410-memory-keys.js |
| memOp | 26649 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26666 | 3 | — | 0410-memory-keys.js |
| memAdd | 26669 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26728 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26733 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26750 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26760 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26766 | 5 | — | 0420-what-is-new.js |
| closeNews | 26773 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26774 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26825 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26848 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26849 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26852 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26863 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26865 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26894 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26904 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26909 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26918 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26968 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26970 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26986 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26995 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27004 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27022 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27044 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27062 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27071 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27088 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27091 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27097 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27106 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27116 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27127 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27151 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27172 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27173 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27187 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27193 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27199 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27214 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27318 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27325 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27353 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27359 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27368 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27375 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27382 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27384 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27390 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27395 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27400 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27401 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27402 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27411 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27416 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27427 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27434 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27458 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27461 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27478 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27509 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27516 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27519 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27522 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27526 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27537 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27556 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27775 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27793 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27795 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27803 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27806 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27815 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27822 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27829 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27857 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27858 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27862 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27874 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27888 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27950 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27983 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28071 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28084 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28117 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28181 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28183 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28221 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28252 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28274 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28333 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28343 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28353 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28451 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28525 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28574 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28648 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28688 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28694 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28752 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28759 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28761 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28781 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28785 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28788 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28789 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28835 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28850 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28854 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28860 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28866 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28912 | 1 | — | 0450-conversion.js |
| fuelFrom | 28913 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28916 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28935 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28937 | 5 | — | 0460-statistics-1.js |
| statNum | 28943 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28958 | 5 | — | 0460-statistics-1.js |
| statVal | 28967 | 4 | — | 0460-statistics-1.js |
| statPlain | 28979 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28990 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29002 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29014 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29027 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29034 | 4 | — | 0460-statistics-1.js |
| statMedian | 29044 | 1 | — | 0460-statistics-1.js |
| statSum | 29048 | 5 | — | 0460-statistics-1.js |
| statOne | 29054 | 17 | — | 0460-statistics-1.js |
| allSame | 29074 | 1 | — | 0460-statistics-1.js |
| statLine | 29077 | 17 | — | 0460-statistics-1.js |
| statR2 | 29096 | 10 | — | 0460-statistics-1.js |
| statModels | 29107 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29226 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29239 | 20 | — | 0460-statistics-1.js |
| slipKey | 29287 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29289 | 155 | — | 0460-statistics-1.js |
| importDecode | 29459 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29476 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29497 | 7 | — | 0460-statistics-1.js |
| importParse | 29505 | 33 | — | 0460-statistics-1.js |
| importFailText | 29538 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29549 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29564 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29639 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29663 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29669 | 2 | — | 0460-statistics-1.js |
| noteWord | 29673 | 1 | — | 0460-statistics-1.js |
| noteUses | 29675 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29689 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30363 | 9 | — | 0460-statistics-1.js |
| DISTS | 30373 | 7 | — | 0460-statistics-1.js |
| distCheck | 30382 | 7 | — | 0460-statistics-1.js |
| distPdf | 30390 | 14 | — | 0460-statistics-1.js |
| distMoments | 30425 | 7 | — | 0470-statistics-2.js |
| distRange | 30432 | 8 | — | 0470-statistics-2.js |
| distExpr | 30446 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30463 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30506 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30534 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30550 | 8 | — | 0470-statistics-2.js |
| tickNum | 30558 | 1 | — | 0470-statistics-2.js |
| binStep | 30562 | 10 | — | 0470-statistics-2.js |
| statPoly | 30573 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30594 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30596 | 1 | — | 0470-statistics-2.js |
| statsNow | 30602 | 1 | — | 0470-statistics-2.js |
| statsWith | 30609 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30621 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30644 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30658 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31396 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31783 | 1 | — | 0480-tools-1.js |
| toolMatches | 31784 | 6 | — | 0480-tools-1.js |
| toolTexts | 31795 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31808 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31817 | 4 | — | 0480-tools-1.js |
| toolMoment | 31826 | 1 | — | 0480-tools-1.js |
| toolCopy | 31827 | 1 | — | 0480-tools-1.js |
| toolKeep | 31828 | 1 | — | 0480-tools-1.js |
| toolMemo | 31830 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31831 | 1 | — | 0480-tools-1.js |
| itApi | 31832 | 8 | — | 0480-tools-1.js |
| loadCAD | 31841 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31847 | 4 | — | 0480-tools-1.js |
| cadApi | 31851 | 12 | — | 0480-tools-1.js |
| openCAD | 31863 | 4 | — | 0480-tools-1.js |
| pickCad | 31869 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31894 | 8 | — | 0480-tools-1.js |
| cadArrived | 31902 | 26 | — | 0480-tools-1.js |
| loadAR | 31929 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31932 | 4 | — | 0480-tools-1.js |
| arApi | 31938 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31945 | 3 | — | 0480-tools-1.js |
| loadTech | 31951 | 4 | — | 0480-tools-1.js |
| jsonOf | 31955 | 1 | — | 0480-tools-1.js |
| techApi | 31956 | 23 | — | 0480-tools-1.js |
| openTech | 31979 | 3 | — | 0480-tools-1.js |
| addToolLine | 31984 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31998 | 1 | — | 0480-tools-1.js |
| itKindOf | 32003 | 15 | — | 0480-tools-1.js |
| itWork | 32018 | 4 | — | 0480-tools-1.js |
| itPreview | 32023 | 8 | — | 0480-tools-1.js |
| itCommit | 32032 | 8 | — | 0480-tools-1.js |
| updateItBand | 32043 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32059 | 3 | — | 0480-tools-1.js |
| useTool | 32062 | 11 | — | 0480-tools-1.js |
| toolRow | 32073 | 5 | — | 0480-tools-1.js |
| openTools | 32078 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32144 | 2 | — | 0480-tools-1.js |
| PV | 32147 | 23 | — | 0480-tools-1.js |
| PHYS | 32172 | 144 | — | 0480-tools-1.js |
| sigDigits | 32317 | 8 | — | 0480-tools-1.js |
| sigRound | 32327 | 13 | — | 0480-tools-1.js |
| unitShow | 32341 | 1 | — | 0480-tools-1.js |
| supNum | 32342 | 1 | — | 0480-tools-1.js |
| unitDim | 32345 | 8 | — | 0480-tools-1.js |
| physValue | 32355 | 15 | — | 0480-tools-1.js |
| physParse | 32371 | 6 | — | 0480-tools-1.js |
| physSolve | 32378 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32419 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32620 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32621 | 1 | — | 0480-tools-1.js |
| prRng | 32624 | 5 | — | 0480-tools-1.js |
| prGcd | 32629 | 1 | — | 0480-tools-1.js |
| prQ | 32630 | 1 | — | 0480-tools-1.js |
| prQtext | 32631 | 1 | — | 0480-tools-1.js |
| prPoly | 32634 | 9 | — | 0480-tools-1.js |
| prMake | 32644 | 75 | — | 0480-tools-1.js |
| prSteps | 32720 | 1 | — | 0480-tools-1.js |
| prAsk | 32721 | 6 | — | 0480-tools-1.js |
| prAnswer | 32728 | 8 | — | 0480-tools-1.js |
| prParts | 32737 | 7 | — | 0480-tools-1.js |
| prJudge | 32745 | 23 | — | 0480-tools-1.js |
| prHint | 32769 | 11 | — | 0480-tools-1.js |
| prRedo | 32780 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32781 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32782 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32786 | 2 | — | 0480-tools-1.js |
| prIsIT | 32788 | 1 | — | 0480-tools-1.js |
| prSub | 32789 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32790 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32791 | 76 | — | 0480-tools-1.js |
| prAskIT | 32867 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32893 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32905 | 18 | — | 0480-tools-1.js |
| prHintIT | 32924 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32952 | 32 | — | 0480-tools-1.js |
| itGoName | 33100 | 6 | — | 0490-tools-2.js |
| itGo | 33106 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33111 | 23 | — | 0490-tools-2.js |
| openITIndex | 33134 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33148 | 13 | — | 0490-tools-2.js |
| prPrint | 33161 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33171 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33281 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33365 | 1 | — | 0490-tools-2.js |
| cardOf | 33374 | 1 | — | 0490-tools-2.js |
| levelName | 33375 | 1 | — | 0490-tools-2.js |
| openLearn | 33376 | 30 | — | 0490-tools-2.js |
| cardGraph | 33407 | 34 | — | 0490-tools-2.js |
| cardExample | 33445 | 18 | — | 0490-tools-2.js |
| cardSection | 33463 | 1 | — | 0490-tools-2.js |
| symLearned | 33480 | 1 | — | 0490-tools-2.js |
| symDictInto | 33481 | 26 | — | 0490-tools-2.js |
| symExample | 33511 | 7 | — | 0490-tools-2.js |
| symSlider | 33519 | 25 | — | 0490-tools-2.js |
| openSymCard | 33545 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33572 | 33 | — | 0490-tools-2.js |
| openCard | 33606 | 34 | — | 0490-tools-2.js |
| autoArgs | 33641 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33651 | 27 | — | 0490-tools-2.js |
| keyWhere | 33682 | 8 | — | 0490-tools-2.js |
| howShown | 33690 | 1 | — | 0490-tools-2.js |
| howGo | 33691 | 1 | — | 0490-tools-2.js |
| howRow | 33692 | 9 | — | 0490-tools-2.js |
| cardForLine | 33702 | 24 | — | 0490-tools-2.js |
| cardKeys | 33727 | 1 | — | 0490-tools-2.js |
| cardHow | 33732 | 7 | — | 0490-tools-2.js |
| lsE | 33740 | 1 | — | 0490-tools-2.js |
| lsS | 33741 | 1 | — | 0490-tools-2.js |
| ownText | 33743 | 1 | — | 0490-tools-2.js |
| lessonFill | 33754 | 10 | — | 0490-tools-2.js |
| prHow | 33766 | 1 | — | 0490-tools-2.js |
| unitSheet | 33769 | 10 | — | 0490-tools-2.js |
| newestLine | 33782 | 1 | — | 0490-tools-2.js |
| openToolId | 33783 | 1 | — | 0490-tools-2.js |
| open3dTry | 33784 | 7 | — | 0490-tools-2.js |
| needLine | 33791 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33792 | 36 | — | 0490-tools-2.js |
| openAppCard | 33828 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33847 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33852 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33860 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33872 | 8 | — | 0500-lists.js |
| openLists | 33880 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33890 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33957 | 2 | — | 0510-result-actions.js |
| copyActs | 33959 | 1 | — | 0510-result-actions.js |
| valueSheet | 33960 | 6 | — | 0510-result-actions.js |
| resultSheet | 33974 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33987 | 7 | — | 0510-result-actions.js |
| keepResult | 34001 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34174 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34379 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34416 | 11 | — | 0520-settings.js |
| fitBar | 34433 | 8 | — | 0520-settings.js |
| fitEntry | 34451 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34467 | 10 | — | 0520-settings.js |
| precisionSheet | 34478 | 14 | — | 0520-settings.js |
| cycle | 34492 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34518 | 5 | — | 0530-about.js |
| shareApp | 34524 | 6 | — | 0530-about.js |
| sendFeedback | 34532 | 9 | — | 0530-about.js |
| openAbout | 34541 | 51 | — | 0530-about.js |
| loadLicenses | 34593 | 10 | — | 0530-about.js |
| openLicenses | 34603 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34633 | 1 | — | 0540-pro.js |
| proPrompt | 34639 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34676 | 5 | — | 0540-pro.js |
| openTerms | 34684 | 1 | — | 0540-pro.js |
| cautionLine | 34690 | 4 | — | 0540-pro.js |
| joinSentences | 34695 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34700 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34712 | 1 | — | 0540-pro.js |
| PRO_LINE | 34714 | 24 | — | 0540-pro.js |
| PRO_INFO | 34739 | 32 | — | 0540-pro.js |
| proFeatures | 34775 | 7 | — | 0540-pro.js |
| proIco | 34805 | 6 | — | 0540-pro.js |
| freeFeatures | 34812 | 6 | — | 0540-pro.js |
| openPro | 34818 | 7 | — | 0540-pro.js |
| proStrip | 34829 | 18 | — | 0540-pro.js |
| fillPro | 34847 | 78 | — | 0540-pro.js |
| buyPro | 34925 | 4 | — | 0540-pro.js |
| restorePro | 34929 | 5 | — | 0540-pro.js |
| proChanged | 34935 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34951 | 30 | — | 0550-export.js |
| plainNumber | 34986 | 4 | — | 0550-export.js |
| clearHistImport | 34998 | 4 | histImport | 0550-export.js |
| importHistory | 35002 | 6 | histImport | 0550-export.js |
| csvContext | 35023 | 6 | — | 0550-export.js |
| readContext | 35029 | 13 | — | 0550-export.js |
| mapSnapshot | 35042 | 1 | — | 0550-export.js |
| fitFormOk | 35047 | 1 | — | 0550-export.js |
| histArith | 35048 | 1 | — | 0550-export.js |
| histValueOk | 35049 | 1 | — | 0550-export.js |
| saysExact | 35052 | 1 | — | 0550-export.js |
| keptValueOk | 35053 | 1 | — | 0550-export.js |
| histDec | 35061 | 1 | — | 0550-export.js |
| histKindCell | 35069 | 1 | — | 0550-export.js |
| histValueCell | 35076 | 1 | — | 0550-export.js |
| histSolFits | 35079 | 9 | — | 0550-export.js |
| histValueFits | 35091 | 21 | — | 0550-export.js |
| histToolFromFile | 35116 | 15 | — | 0550-export.js |
| withZeros | 35133 | 1 | — | 0550-export.js |
| histKeyExpr | 35134 | 1 | — | 0550-export.js |
| histFromComma | 35136 | 7 | — | 0550-export.js |
| histFromFile | 35147 | 6 | — | 0550-export.js |
| histExprFromFile | 35156 | 4 | — | 0550-export.js |
| histMinute | 35162 | 1 | — | 0550-export.js |
| histFileSame | 35175 | 23 | — | 0550-export.js |
| histAnswerKey | 35201 | 6 | — | 0550-export.js |
| histSameLine | 35210 | 2 | — | 0550-export.js |
| renumberRead | 35216 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35231 | 6 | — | 0550-export.js |
| parseHistoryFile | 35238 | 91 | — | 0550-export.js |
| histCsvKey | 35354 | 1 | — | 0550-export.js |
| readHistoryFile | 35363 | 85 | histPinned | 0550-export.js |
| historyFileText | 35452 | 1 | — | 0550-export.js |
| exportHistory | 35455 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35486 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35491 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35499 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35509 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35515 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35524 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35542 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35572 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35595 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35602 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35637 | 7 | — | 0570-back-pause.js |
| resetKeys | 35648 | 5 | — | 0570-back-pause.js |
| resetSheet | 35653 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35678 | 12 | — | 0570-back-pause.js |
| undoReady | 35692 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35696 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35698 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35701 | 7 | — | 0570-back-pause.js |
| resetAll | 35708 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35738 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35747 | 23 | — | 0570-back-pause.js |
| defsOf | 35770 | 1 | — | 0570-back-pause.js |
| namesGone | 35772 | 10 | — | 0570-back-pause.js |
| putBackLater | 35785 | 7 | — | 0570-back-pause.js |
| lostSheet | 35794 | 10 | — | 0570-back-pause.js |
| resetUndo | 35804 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35865 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35874 | 4 | — | 0570-back-pause.js |
| plainObj | 35878 | 1 | — | 0570-back-pause.js |
| keptInner | 35880 | 1 | — | 0570-back-pause.js |
| nameOk | 35882 | 1 | — | 0570-back-pause.js |
| textOk | 35883 | 1 | — | 0570-back-pause.js |
| defVarOk | 35884 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35885 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35888 | 2 | — | 0570-back-pause.js |
| backupValue | 35891 | 57 | — | 0570-back-pause.js |
| backupCheck | 35951 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36000 | 4 | — | 0570-back-pause.js |
| utf8Size | 36025 | 10 | — | 0570-back-pause.js |
| megabytes | 36035 | 1 | — | 0570-back-pause.js |
| groupedInt | 36036 | 1 | — | 0570-back-pause.js |
| backupOver | 36038 | 35 | — | 0570-back-pause.js |
| backupData | 36074 | 24 | — | 0570-back-pause.js |
| backupExport | 36098 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36135 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36149 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36167 | 13 | — | 0570-back-pause.js |
| backupArrived | 36181 | 7 | — | 0570-back-pause.js |
| backupSheet | 36189 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36219 | 1 | — | 0570-back-pause.js |
| defineEach | 36221 | 12 | — | 0570-back-pause.js |
| backupApply | 36233 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36284 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36285 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36318 | 3 | — | 0580-boot.js |
| activeSkin | 36321 | 1 | — | 0580-boot.js |
| skinFace | 36323 | 6 | — | 0580-boot.js |
| openSettingAt | 36330 | 8 | — | 0580-boot.js |
| openThemes | 36339 | 5 | — | 0580-boot.js |
| closeSkinTip | 36349 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36350 | 21 | skinTip | 0580-boot.js |
| tellBars | 36374 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36384 | 7 | — | 0580-boot.js |
| addKeyHint | 36392 | 4 | — | 0580-boot.js |
| syncKeyHints | 36396 | 6 | — | 0580-boot.js |
| fitKeyHints | 36404 | 13 | — | 0580-boot.js |
| applyTheme | 36418 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36449 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36473 | 20 | — | 0580-boot.js |
| chooseLanguage | 36496 | 5 | — | 0580-boot.js |
| langAutoLabel | 36502 | 5 | — | 0580-boot.js |
| langAutoNote | 36507 | 1 | — | 0580-boot.js |
| setLanguage | 36508 | 25 | — | 0580-boot.js |
| boot | 36557 | 28 | — | 0580-boot.js |
| startupMark | 36590 | 8 | — | 0580-boot.js |
| startEngine | 36598 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
