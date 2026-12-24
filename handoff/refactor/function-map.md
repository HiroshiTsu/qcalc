# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,818、ページの関数の一番上の関数 1,637、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22924 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30810 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29841 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24311 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5187 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22668 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25747 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27708 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13538 | 215 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34326 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16477 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24963 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21754 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32571 | 193 | tools | 0480-tools-1.js |
| openWhole | 8924 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19071 | 184 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31548 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20747 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19838 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16700 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21546 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29441 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11275 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32324 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17263 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26100 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16222 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4663 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15974 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14249 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11438 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1725 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2717 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27942 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10654 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1732 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2222 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2458 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26270 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8053 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2682 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26398 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29714 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1729 | 47 | 2 | keepLine, releaseKept |
| histSel | 1707 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1734 | 7 | 2 | liveCell, liveCellOff |
| page | 2016 | 7 | 2 | setPage, settingsChanged |
| sugData | 12359 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1709 | 5 | 2 | memAdd, memOp |
| backupTip | 36446 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1707 | 4 | 2 | closeNews, showNews |
| fromBand | 1735 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5153 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5153 | 3 | 2 | commit, commitWork |
| skinTip | 36511 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1707 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1734 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1805 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1733 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5153 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11816 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12359 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35158 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 45 | 1 | applyNumFmt |
| commaMode | 898 | 36 | 1 | applyNumFmt |
| engineReady | 3440 | 11 | 1 | startEngine |
| ansNos | 1608 | 9 | 1 | setAnsNos |
| PRO | 1157 | 6 | 1 | proChanged |
| keysFolded | 2266 | 6 | 1 | foldKeys |
| dualKeys | 2222 | 5 | 1 | applyDualKeys |
| histTouching | 1748 | 4 | 1 | histTouchEnd |
| rpnKeys | 2175 | 4 | 1 | buildKeypad |
| digitsSeen | 27146 | 4 | 1 | digitsMark |
| histReveal | 1738 | 3 | 1 | revealHistLine |
| pinch | 1865 | 3 | 1 | bindPinch |
| engineName | 34671 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1733 | 2 | 1 | showPreview |
| progEl | 2394 | 2 | 1 | progBand |
| previewTimer | 3440 | 2 | 1 | exprChanged |
| busyTimer | 5153 | 2 | 1 | commitWork |
| flashTimer | 5470 | 2 | 1 | flashRecorded |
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
| tgt | 2719 | 1 | — | 0080-elements-1.js |
| boxed | 2719 | 1 | — | 0080-elements-1.js |
| targetChanged | 2720 | 1 | — | 0080-elements-1.js |
| boxSelected | 2722 | 1 | — | 0080-elements-1.js |
| insert | 2723 | 32 | — | 0080-elements-1.js |
| naturalKey | 2760 | 17 | — | 0080-elements-1.js |
| naturalMove | 2779 | 11 | — | 0080-elements-1.js |
| mlOn | 2797 | 1 | — | 0080-elements-1.js |
| mlSetup | 2808 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2837 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2839 | 1 | — | 0080-elements-1.js |
| mlFromField | 2842 | 12 | — | 0080-elements-1.js |
| mlChanged | 2855 | 12 | — | 0080-elements-1.js |
| mlWords | 2868 | 5 | — | 0080-elements-1.js |
| mlTeX | 2878 | 15 | — | 0080-elements-1.js |
| mlInsert | 2894 | 11 | — | 0080-elements-1.js |
| mlAction | 2906 | 9 | — | 0080-elements-1.js |
| action | 2915 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3006 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3124 | 14 | — | 0080-elements-1.js |
| autosize | 3138 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3160 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3167 | 15 | — | 0080-elements-1.js |
| revealX | 3182 | 15 | — | 0080-elements-1.js |
| focusExpr | 3197 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3215 | 20 | — | 0085-key-tabs-fit.js |
| exprKeys | 3257 | 11 | — | 0087-expr-keys.js |
| fpLine | 3269 | 4 | — | 0087-expr-keys.js |
| fpView | 3274 | 10 | — | 0087-expr-keys.js |
| fpKey | 3284 | 5 | — | 0087-expr-keys.js |
| fpEquals | 3289 | 1 | — | 0087-expr-keys.js |
| fpDefs | 3291 | 3 | — | 0087-expr-keys.js |
| fpLetters | 3294 | 7 | — | 0087-expr-keys.js |
| fpPage | 3301 | 8 | — | 0087-expr-keys.js |
| fpSwitch | 3310 | 9 | — | 0087-expr-keys.js |
| fpBuild | 3319 | 23 | — | 0087-expr-keys.js |
| fpRow | 3343 | 16 | — | 0087-expr-keys.js |
| showExprKeys | 3359 | 13 | — | 0087-expr-keys.js |
| fpRoom | 3374 | 11 | — | 0087-expr-keys.js |
| hideExprKeys | 3385 | 6 | — | 0087-expr-keys.js |
| normalizeJa | 3395 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3413 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3424 | 6 | — | 0090-elements-2.js |
| normalizeField | 3430 | 7 | — | 0090-elements-2.js |
| noteField | 3447 | 9 | — | 0090-elements-2.js |
| stepField | 3456 | 13 | — | 0090-elements-2.js |
| syncTyping | 3471 | 1 | — | 0090-elements-2.js |
| exprChanged | 3472 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3493 | 1 | — | 0090-elements-2.js |
| asRead | 3494 | 1 | — | 0090-elements-2.js |
| treeProblem | 3496 | 16 | — | 0090-elements-2.js |
| isOpen | 3513 | 1 | — | 0090-elements-2.js |
| updateMathView | 3517 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3547 | 8 | — | 0090-elements-2.js |
| mathMarks | 3558 | 9 | — | 0090-elements-2.js |
| naturalSource | 3570 | 8 | — | 0090-elements-2.js |
| revealAt | 3578 | 10 | — | 0090-elements-2.js |
| revealIn | 3589 | 5 | — | 0090-elements-2.js |
| inputNotes | 3626 | 74 | — | 0090-elements-2.js |
| withNotes | 3702 | 10 | — | 0090-elements-2.js |
| previewFor | 3714 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3739 | 9 | — | 0090-elements-2.js |
| previewRefs | 3751 | 9 | — | 0090-elements-2.js |
| runPreview | 3760 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3797 | 16 | — | 0090-elements-2.js |
| shownText | 3814 | 6 | — | 0090-elements-2.js |
| displayResult | 3820 | 6 | — | 0090-elements-2.js |
| copyResultText | 3828 | 5 | — | 0090-elements-2.js |
| latexOf | 3836 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3870 | 20 | — | 0090-elements-2.js |
| ungroupText | 3892 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3898 | 4 | — | 0090-elements-2.js |
| resultText | 3902 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3913 | 40 | — | 0090-elements-2.js |
| supText | 3966 | 1 | — | 0090-elements-2.js |
| topApprox | 3968 | 13 | — | 0090-elements-2.js |
| resultLines | 3982 | 7 | — | 0090-elements-2.js |
| hasUnits | 3990 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3996 | 7 | — | 0090-elements-2.js |
| numberNodes | 4006 | 41 | — | 0090-elements-2.js |
| plainInto | 4048 | 14 | — | 0090-elements-2.js |
| groupText | 4068 | 14 | — | 0090-elements-2.js |
| mathWords | 4086 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4150 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4181 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4218 | 7 | — | 0090-elements-2.js |
| showResult | 4225 | 20 | — | 0090-elements-2.js |
| showReply | 4245 | 1 | — | 0090-elements-2.js |
| fitLines | 4248 | 33 | — | 0090-elements-2.js |
| isMathWord | 4284 | 1 | — | 0090-elements-2.js |
| mathResult | 4287 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4427 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4428 | 6 | — | 0090-elements-2.js |
| localMessage | 4434 | 13 | — | 0090-elements-2.js |
| sayable | 4455 | 1 | — | 0090-elements-2.js |
| POLE | 4456 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4457 | 1 | — | 0090-elements-2.js |
| typedCall | 4459 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4463 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4474 | 1 | — | 0100-giac-1.js |
| casKind | 4478 | 4 | — | 0100-giac-1.js |
| lateReply | 4482 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4484 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4495 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4496 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4506 | 7 | — | 0100-giac-1.js |
| casHint | 4514 | 13 | — | 0100-giac-1.js |
| casLoad | 4530 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4534 | 9 | — | 0100-giac-1.js |
| casFailText | 4545 | 1 | — | 0100-giac-1.js |
| casPlain | 4552 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4553 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4558 | 6 | — | 0100-giac-1.js |
| casChecks | 4567 | 1 | — | 0100-giac-1.js |
| casSame | 4568 | 1 | — | 0100-giac-1.js |
| casClose | 4568 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4569 | 1 | — | 0100-giac-1.js |
| casCheck | 4569 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4576 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4606 | 21 | — | 0100-giac-1.js |
| casAngled | 4632 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4638 | 12 | — | 0100-giac-1.js |
| casSigned | 4653 | 9 | — | 0100-giac-1.js |
| casTry | 4663 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4809 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4832 | 64 | — | 0100-giac-1.js |
| whyNone | 4897 | 6 | — | 0100-giac-1.js |
| topArgs | 4904 | 10 | — | 0100-giac-1.js |
| orderNote | 4916 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4919 | 1 | — | 0100-giac-1.js |
| engineForm | 4920 | 1 | — | 0100-giac-1.js |
| exactAgain | 4931 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4942 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4980 | 15 | — | 0100-giac-1.js |
| quantityName | 4995 | 1 | — | 0100-giac-1.js |
| dimText | 4997 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5009 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5014 | 25 | — | 0100-giac-1.js |
| showPreview | 5047 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5059 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5060 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5061 | 36 | — | 0100-giac-1.js |
| inchHint | 5100 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5111 | 1 | — | 0100-giac-1.js |
| symbolNote | 5114 | 20 | — | 0100-giac-1.js |
| inchNote | 5134 | 11 | — | 0100-giac-1.js |
| cutMessage | 5146 | 6 | — | 0100-giac-1.js |
| commit | 5168 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5184 | 3 | — | 0100-giac-1.js |
| commitWork | 5187 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5464 | 1 | — | 0100-giac-1.js |
| keptStale | 5465 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5467 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5471 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5478 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5524 | 19 | — | 0100-giac-1.js |
| releaseKept | 5545 | 31 | kept | 0100-giac-1.js |
| keptCut | 5582 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5633 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5657 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5667 | 16 | — | 0100-giac-1.js |
| definitionMade | 5683 | 24 | — | 0100-giac-1.js |
| setInput | 5707 | 11 | — | 0100-giac-1.js |
| hasAns | 5724 | 1 | — | 0110-giac-2.js |
| ansResolved | 5725 | 14 | — | 0110-giac-2.js |
| ansAgain | 5744 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5768 | 7 | — | 0110-giac-2.js |
| announce | 5800 | 7 | — | 0110-giac-2.js |
| formBoxes | 5833 | 1 | — | 0110-giac-2.js |
| cfRow | 5835 | 1 | — | 0110-giac-2.js |
| cfCol | 5836 | 1 | — | 0110-giac-2.js |
| cfOp | 5837 | 1 | — | 0110-giac-2.js |
| cfBig | 5838 | 1 | — | 0110-giac-2.js |
| cfT | 5839 | 1 | — | 0110-giac-2.js |
| cfLbl | 5840 | 1 | — | 0110-giac-2.js |
| textWidth | 5940 | 1 | — | 0110-giac-2.js |
| cfTeX | 5942 | 1 | — | 0110-giac-2.js |
| renderTeX | 5943 | 4 | — | 0110-giac-2.js |
| scanBox | 5951 | 11 | — | 0110-giac-2.js |
| boxText | 5963 | 5 | — | 0110-giac-2.js |
| isName | 5968 | 1 | — | 0110-giac-2.js |
| asUnknown | 5971 | 5 | — | 0110-giac-2.js |
| formUnknown | 5979 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5981 | 9 | — | 0110-giac-2.js |
| formVar | 5991 | 5 | — | 0110-giac-2.js |
| formValue | 5996 | 10 | — | 0110-giac-2.js |
| eqNames | 6007 | 4 | — | 0110-giac-2.js |
| countEq | 6011 | 1 | — | 0110-giac-2.js |
| formProblems | 6013 | 36 | — | 0110-giac-2.js |
| formMissing | 6050 | 9 | — | 0110-giac-2.js |
| openForm | 6060 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6183 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6245 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6269 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6319 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6323 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6358 | 7 | — | 0110-giac-2.js |
| showCellPos | 6365 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6370 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6398 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6408 | 1 | — | 0110-giac-2.js |
| buildEquations | 6409 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6443 | 2 | — | 0110-giac-2.js |
| removeEquation | 6445 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6456 | 6 | — | 0110-giac-2.js |
| eqSide | 6463 | 5 | — | 0110-giac-2.js |
| solveExpr | 6468 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6482 | 4 | — | 0110-giac-2.js |
| closeForm | 6486 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6498 | 4 | — | 0110-giac-2.js |
| focusBox | 6505 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6514 | 11 | — | 0110-giac-2.js |
| formEnter | 6528 | 17 | — | 0110-giac-2.js |
| formChanged | 6545 | 68 | — | 0110-giac-2.js |
| revealResult | 6617 | 14 | — | 0110-giac-2.js |
| formInsert | 6632 | 17 | — | 0110-giac-2.js |
| formCalculate | 6649 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6682 | 8 | — | 0110-giac-2.js |
| formRestore | 6690 | 8 | — | 0110-giac-2.js |
| formRemember | 6699 | 19 | — | 0110-giac-2.js |
| keepDraft | 6721 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6726 | 5 | — | 0110-giac-2.js |
| formStep | 6732 | 14 | — | 0110-giac-2.js |
| formClear | 6746 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6757 | 23 | — | 0110-giac-2.js |
| matrixCells | 6781 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6791 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6804 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6821 | 11 | — | 0110-giac-2.js |
| pasteValue | 6834 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6842 | 10 | — | 0110-giac-2.js |
| pastedValues | 6853 | 12 | — | 0110-giac-2.js |
| pasteText | 6867 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6873 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6940 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6949 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6978 | 27 | — | 0110-giac-2.js |
| parseBlock | 7005 | 17 | — | 0110-giac-2.js |
| formPaste | 7022 | 42 | — | 0110-giac-2.js |
| splitTop | 7066 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7077 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7120 | 9 | — | 0110-giac-2.js |
| hasX | 7135 | 1 | — | 0110-giac-2.js |
| r6 | 7136 | 1 | — | 0110-giac-2.js |
| eqVars | 7137 | 4 | — | 0110-giac-2.js |
| formGraphable | 7141 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7161 | 12 | — | 0110-giac-2.js |
| around | 7173 | 1 | — | 0110-giac-2.js |
| pairText | 7174 | 1 | — | 0110-giac-2.js |
| formGraph | 7175 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7259 | 11 | — | 0120-giac-3.js |
| plotSystem | 7271 | 15 | — | 0120-giac-3.js |
| matrixRows | 7297 | 15 | — | 0120-giac-3.js |
| graphRoute | 7312 | 39 | — | 0120-giac-3.js |
| graphOf | 7351 | 23 | — | 0120-giac-3.js |
| graphLabel | 7375 | 2 | — | 0120-giac-3.js |
| plottable | 7382 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7391 | 1 | — | 0120-giac-3.js |
| beforeClose | 7393 | 4 | — | 0120-giac-3.js |
| selectBox | 7399 | 17 | — | 0120-giac-3.js |
| firstPart | 7418 | 1 | — | 0120-giac-3.js |
| referenceParts | 7432 | 1 | — | 0120-giac-3.js |
| referenceText | 7433 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7434 | 1 | — | 0120-giac-3.js |
| lineRefs | 7436 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7437 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7464 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7471 | 20 | — | 0120-giac-3.js |
| putAns | 7494 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7505 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7507 | 1 | — | 0120-giac-3.js |
| rowValue | 7538 | 8 | — | 0120-giac-3.js |
| insertText | 7549 | 1 | — | 0120-giac-3.js |
| wrapValue | 7550 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7553 | 7 | — | 0120-giac-3.js |
| roundHowText | 7561 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7567 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7573 | 1 | — | 0120-giac-3.js |
| sureZeros | 7578 | 5 | — | 0120-giac-3.js |
| farFrom | 7584 | 8 | — | 0120-giac-3.js |
| halfUlp | 7593 | 1 | — | 0120-giac-3.js |
| keptValue | 7601 | 7 | — | 0120-giac-3.js |
| applyUnc | 7610 | 1 | — | 0120-giac-3.js |
| settlePM | 7615 | 1 | — | 0120-giac-3.js |
| settleUnc | 7620 | 22 | — | 0120-giac-3.js |
| pmRight | 7659 | 1 | — | 0120-giac-3.js |
| lossKind | 7660 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7675 | 1 | — | 0120-giac-3.js |
| lossFound | 7678 | 18 | — | 0120-giac-3.js |
| settleLoss | 7698 | 34 | — | 0120-giac-3.js |
| lossPreview | 7734 | 6 | — | 0120-giac-3.js |
| decParts | 7742 | 1 | — | 0120-giac-3.js |
| sigDigits | 7744 | 1 | — | 0120-giac-3.js |
| roundSig | 7746 | 1 | — | 0120-giac-3.js |
| decAgree | 7748 | 1 | — | 0120-giac-3.js |
| curPrecision | 7750 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7754 | 1 | — | 0120-giac-3.js |
| ansBack | 7770 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7788 | 1 | — | 0120-giac-3.js |
| bigGet | 7794 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7797 | 1 | — | 0120-giac-3.js |
| bigTried | 7798 | 1 | — | 0120-giac-3.js |
| hpGet | 7799 | 1 | — | 0120-giac-3.js |
| selUnc | 7803 | 5 | — | 0120-giac-3.js |
| lineUsable | 7809 | 1 | — | 0120-giac-3.js |
| refApprox | 7811 | 6 | — | 0120-giac-3.js |
| refineRefs | 7821 | 36 | — | 0120-giac-3.js |
| askExact | 7863 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7871 | 10 | — | 0120-giac-3.js |
| knowSure | 7883 | 26 | — | 0120-giac-3.js |
| sureRefs | 7910 | 1 | — | 0120-giac-3.js |
| lineAgain | 7916 | 1 | — | 0120-giac-3.js |
| ungrouped | 7917 | 1 | — | 0120-giac-3.js |
| bigExact | 7918 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7959 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7971 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7977 | 4 | — | 0120-giac-3.js |
| insertResult | 7982 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8020 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8029 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8031 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8037 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8038 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8046 | 1 | — | 0120-giac-3.js |
| renderHistory | 8054 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8093 | 4 | — | 0120-giac-3.js |
| drawOlder | 8097 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8112 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8116 | 12 | — | 0120-giac-3.js |
| historyItem | 8129 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8192 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8218 | 16 | — | 0120-giac-3.js |
| oneItems | 8240 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8241 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8242 | 11 | — | 0120-giac-3.js |
| oneLines | 8253 | 14 | — | 0120-giac-3.js |
| edgeFade | 8269 | 6 | — | 0120-giac-3.js |
| fadeSel | 8279 | 1 | — | 0120-giac-3.js |
| fadesIn | 8280 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8293 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8302 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8328 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8379 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8380 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8388 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8422 | 93 | — | 0120-giac-3.js |
| functionOfX | 8518 | 8 | — | 0120-giac-3.js |
| outerParens | 8527 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8546 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8605 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8615 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8625 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8638 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8642 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8654 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8656 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8669 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8672 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8692 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8698 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8699 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8706 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8736 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8737 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8741 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8759 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8877 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8924 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9110 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9172 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9204 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9225 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10339 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10353 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10356 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10362 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10363 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10380 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10384 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10385 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10397 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10407 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10469 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10509 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10638 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10680 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10687 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10688 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10700 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10701 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10702 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10703 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10709 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10735 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10743 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10809 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10851 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10860 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10869 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10878 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10888 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10902 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10918 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10923 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10935 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10936 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10938 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10941 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10947 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10960 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10961 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10963 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10970 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10988 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10999 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11004 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11018 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11034 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11048 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11049 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11098 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11100 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11143 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11161 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11169 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11190 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11191 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11204 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11220 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11254 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11270 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11275 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11430 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11439 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11457 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11466 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11487 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11493 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11514 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11520 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11530 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11545 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11577 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11582 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11621 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11650 | 17 | — | 0150-a-line-of-the.js |
| panel | 11669 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11714 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11787 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11795 | 14 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11817 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11822 | 14 | — | 0160-examples.js |
| runStarter | 11836 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11846 | 1 | — | 0160-examples.js |
| useExample | 11988 | 5 | — | 0160-examples.js |
| openExamples | 11993 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12027 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12062 | 7 | — | 0170-catalogs.js |
| catName | 12106 | 1 | — | 0170-catalogs.js |
| openCatalog | 12225 | 73 | — | 0170-catalogs.js |
| catalogRow | 12298 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12332 | 11 | — | 0170-catalogs.js |
| useItem | 12343 | 5 | — | 0170-catalogs.js |
| unitText | 12385 | 5 | — | 0170-catalogs.js |
| loadSugData | 12390 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12397 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12425 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12441 | 15 | — | 0170-catalogs.js |
| unitsIn | 12458 | 14 | — | 0170-catalogs.js |
| unitNote | 12472 | 1 | — | 0170-catalogs.js |
| conversionChips | 12507 | 13 | — | 0170-catalogs.js |
| nameChips | 12522 | 40 | — | 0170-catalogs.js |
| unitCategory | 12563 | 4 | — | 0170-catalogs.js |
| showSuggest | 12567 | 11 | — | 0170-catalogs.js |
| applySuggest | 12579 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12600 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12642 | 62 | — | 0170-catalogs.js |
| argContext | 12709 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12727 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12763 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12791 | 1 | — | 0180-plot.js |
| topParts | 12793 | 12 | — | 0180-plot.js |
| topEquals | 12806 | 9 | — | 0180-plot.js |
| polarText | 12816 | 1 | — | 0180-plot.js |
| lineItems | 12818 | 28 | — | 0180-plot.js |
| equal2dKey | 12850 | 1 | — | 0180-plot.js |
| equal2dFor | 12851 | 9 | — | 0180-plot.js |
| plotItems | 12860 | 7 | — | 0180-plot.js |
| itemDefines | 12870 | 1 | — | 0180-plot.js |
| boxKind | 12885 | 1 | — | 0180-plot.js |
| tRange | 12887 | 1 | — | 0180-plot.js |
| sampleCurve | 12889 | 27 | — | 0180-plot.js |
| marchCells | 12918 | 48 | — | 0180-plot.js |
| gridAxis | 12966 | 1 | — | 0180-plot.js |
| computeImplicit | 12968 | 50 | — | 0180-plot.js |
| implicitWindow | 13019 | 8 | — | 0180-plot.js |
| shownExpr | 13030 | 1 | — | 0180-plot.js |
| setItems | 13031 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13071 | 1 | — | 0190-sliders.js |
| sliderLetters | 13073 | 10 | — | 0190-sliders.js |
| withSliders | 13084 | 8 | — | 0190-sliders.js |
| sliderOf | 13095 | 9 | — | 0190-sliders.js |
| sliderSet | 13104 | 5 | — | 0190-sliders.js |
| sliderValues | 13109 | 5 | — | 0190-sliders.js |
| sliderShown | 13114 | 1 | — | 0190-sliders.js |
| sliderBox | 13117 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13245 | 22 | — | 0190-sliders.js |
| sliderGif | 13269 | 39 | — | 0190-sliders.js |
| frameWithBand | 13309 | 12 | — | 0190-sliders.js |
| closedCurve | 13323 | 6 | — | 0190-sliders.js |
| selfCrossings | 13335 | 35 | — | 0190-sliders.js |
| crossesItself | 13370 | 38 | — | 0190-sliders.js |
| overlapShare | 13411 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13447 | 1 | — | 0190-sliders.js |
| curveValue | 13448 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13464 | 23 | — | 0190-sliders.js |
| computeCurves | 13487 | 12 | — | 0190-sliders.js |
| curvesBox | 13500 | 8 | — | 0190-sliders.js |
| drawCurves | 13508 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13528 | 10 | — | 0190-sliders.js |
| openPlot | 13538 | 215 | — | 0190-sliders.js |
| openPlotWith | 13761 | 30 | — | 0190-sliders.js |
| askEngine | 13796 | 4 | — | 0190-sliders.js |
| askNumber | 13805 | 4 | — | 0190-sliders.js |
| askText | 13811 | 1 | — | 0190-sliders.js |
| withoutC | 13815 | 8 | — | 0190-sliders.js |
| applyPending | 13824 | 45 | — | 0190-sliders.js |
| compute | 13869 | 98 | — | 0190-sliders.js |
| autoView | 13967 | 50 | — | 0190-sliders.js |
| ctlRoom | 14018 | 4 | — | 0190-sliders.js |
| withoutRoom | 14023 | 5 | — | 0190-sliders.js |
| gifRoom | 14029 | 5 | — | 0190-sliders.js |
| niceStep | 14034 | 6 | — | 0190-sliders.js |
| engineNum | 14042 | 3 | — | 0190-sliders.js |
| fmt | 14046 | 7 | — | 0190-sliders.js |
| gridValues | 14055 | 8 | — | 0190-sliders.js |
| viewOk | 14064 | 4 | — | 0190-sliders.js |
| draw | 14068 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14179 | 27 | — | 0190-sliders.js |
| shortValue | 14208 | 10 | — | 0190-sliders.js |
| zoom | 14218 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14249 | 134 | — | 0190-sliders.js |
| showPoint | 14383 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14409 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14457 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14458 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14463 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14479 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14483 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14484 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14499 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14528 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14538 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14559 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14611 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14615 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14616 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14618 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14622 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14633 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14644 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14654 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14680 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14696 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14717 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14724 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14731 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14750 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14768 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14770 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14783 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14810 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14812 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14817 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14830 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14838 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14840 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14860 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14883 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14889 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14896 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14915 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14946 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14958 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14971 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14973 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14978 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14984 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14985 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14987 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14988 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14995 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15006 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15034 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15102 | 62 | — | 0230-area.js |
| syncAreaBox | 15165 | 8 | — | 0230-area.js |
| setAreaOpen | 15175 | 11 | — | 0230-area.js |
| revToggled | 15188 | 11 | — | 0230-area.js |
| revFailed | 15207 | 6 | — | 0230-area.js |
| revLit | 15213 | 1 | — | 0230-area.js |
| revTo3d | 15214 | 25 | — | 0230-area.js |
| revHint | 15241 | 13 | — | 0230-area.js |
| revReady | 15256 | 7 | — | 0230-area.js |
| buildShapes | 15267 | 27 | — | 0230-area.js |
| buildShapes2d | 15294 | 1 | — | 0230-area.js |
| drawShape2d | 15297 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15309 | 23 | — | 0230-area.js |
| areaG | 15332 | 1 | — | 0230-area.js |
| areaTyped | 15336 | 1 | — | 0230-area.js |
| areaPairChanged | 15337 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15409 | 16 | — | 0230-area.js |
| findCrossings | 15429 | 35 | — | 0230-area.js |
| crossingsOver | 15467 | 12 | — | 0230-area.js |
| niceNumber | 15481 | 14 | — | 0230-area.js |
| short | 15495 | 1 | — | 0230-area.js |
| numberPart | 15497 | 4 | — | 0230-area.js |
| splitRoots | 15502 | 8 | — | 0230-area.js |
| computeArea | 15513 | 11 | — | 0230-area.js |
| areaNotDrawn | 15525 | 10 | — | 0230-area.js |
| areaKey | 15536 | 4 | — | 0230-area.js |
| showAreaMode | 15540 | 7 | — | 0230-area.js |
| setAreaMode | 15547 | 11 | — | 0230-area.js |
| revealArea | 15559 | 9 | — | 0230-area.js |
| computeAreaOnly | 15569 | 75 | — | 0230-area.js |
| seriesY | 15646 | 11 | — | 0230-area.js |
| drawArea | 15657 | 88 | — | 0230-area.js |
| fmtK | 15746 | 5 | — | 0230-area.js |
| revState | 15752 | 4 | — | 0230-area.js |
| revUndoable | 15756 | 12 | — | 0230-area.js |
| revRestore | 15768 | 7 | — | 0230-area.js |
| revOpen | 15776 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15795 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15796 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15798 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15803 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15815 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15818 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15833 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15867 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15874 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15882 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15903 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15913 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15917 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15972 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15974 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16112 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16139 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16222 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16366 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16398 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16411 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16427 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16428 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16430 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16442 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16455 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16462 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16466 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16477 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16683 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16700 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16865 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16883 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16886 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16910 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16930 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16937 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16962 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16975 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17041 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17154 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17189 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17202 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17232 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17254 | 1 | — | 0260-volume.js |
| shapeTo3d | 17256 | 7 | — | 0260-volume.js |
| buildVolume3d | 17263 | 143 | — | 0260-volume.js |
| volumeAuto | 17408 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17420 | 6 | — | 0260-volume.js |
| drawSphere | 17428 | 26 | — | 0260-volume.js |
| clearVolume | 17455 | 8 | — | 0260-volume.js |
| setVolumeShade | 17465 | 15 | — | 0260-volume.js |
| solidNow | 17488 | 7 | — | 0260-volume.js |
| showSolidValues | 17495 | 17 | — | 0260-volume.js |
| solidRefresh | 17513 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17518 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17525 | 30 | — | 0260-volume.js |
| volumeSetup | 17556 | 10 | — | 0260-volume.js |
| realRegion | 17576 | 10 | — | 0260-volume.js |
| findRealRegion | 17586 | 58 | — | 0260-volume.js |
| signChanges | 17645 | 9 | — | 0260-volume.js |
| polar | 17654 | 1 | — | 0260-volume.js |
| regionExpr | 17657 | 6 | — | 0260-volume.js |
| regionNumeric | 17665 | 10 | — | 0260-volume.js |
| regionDigits | 17676 | 1 | — | 0260-volume.js |
| regionExact | 17682 | 1 | — | 0260-volume.js |
| regionIntegral | 17685 | 9 | — | 0260-volume.js |
| aboutValue | 17695 | 1 | — | 0260-volume.js |
| computeVolume | 17698 | 32 | — | 0260-volume.js |
| encOffer | 17733 | 9 | — | 0260-volume.js |
| computeSurface | 17744 | 64 | — | 0260-volume.js |
| encD | 17831 | 1 | — | 0260-volume.js |
| encGrid | 17833 | 5 | — | 0260-volume.js |
| encParts | 17839 | 22 | — | 0260-volume.js |
| encEdge | 17863 | 14 | — | 0260-volume.js |
| nearSimples | 17878 | 12 | — | 0260-volume.js |
| nearSimple | 17890 | 1 | — | 0260-volume.js |
| shiftSq | 17892 | 1 | — | 0260-volume.js |
| encValues | 17894 | 1 | — | 0260-volume.js |
| encRound | 17896 | 39 | — | 0260-volume.js |
| encRect | 17937 | 33 | — | 0260-volume.js |
| encSum | 17972 | 28 | — | 0260-volume.js |
| encNumeric | 18002 | 6 | — | 0260-volume.js |
| encText | 18009 | 12 | — | 0260-volume.js |
| encExpr | 18023 | 13 | — | 0260-volume.js |
| encIntegral | 18038 | 20 | — | 0260-volume.js |
| encRegion | 18061 | 34 | — | 0260-volume.js |
| computeEnclosed | 18096 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18186 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18187 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18200 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18212 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18233 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18235 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18335 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18408 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18425 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18425 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18427 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18434 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18449 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18457 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18463 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18497 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18507 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18519 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18603 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18609 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18618 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18690 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18692 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18701 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18726 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18757 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18823 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18843 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18856 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18867 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18868 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18874 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18924 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18925 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18931 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18955 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18964 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18995 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19002 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19005 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19012 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19030 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19034 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19058 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19065 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19070 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19071 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19256 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19269 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19319 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19327 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19343 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19377 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19395 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19396 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19403 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19409 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19421 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19426 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19441 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19460 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19481 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19531 | 10 | — | 0290-3d-plot-1.js |
| labText | 19542 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19545 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19546 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19557 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19572 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19577 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19596 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19611 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19640 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19642 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19644 | 1 | — | 0290-3d-plot-1.js |
| digits | 19646 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19656 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19660 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19667 | 29 | — | 0290-3d-plot-1.js |
| digText | 19697 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19706 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19708 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19710 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19714 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19726 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19806 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19815 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19831 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19838 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20011 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20038 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20067 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20088 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20100 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20113 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20126 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20184 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20187 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20216 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20294 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20325 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20366 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20411 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20418 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20424 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20433 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20438 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20444 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20445 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20446 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20450 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20451 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20452 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20460 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20512 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20536 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20593 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20623 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20654 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20678 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20685 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20740 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20747 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20958 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20977 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21020 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21023 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21024 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21026 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21030 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21036 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21151 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21200 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21220 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21355 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21368 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21425 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21546 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21711 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21754 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21954 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21975 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21977 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21988 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22007 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22038 | 1 | — | 0310-3d-plot-3.js |
| pp | 22040 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22043 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22050 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22060 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22067 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22105 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22145 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22153 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22160 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22190 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22192 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22199 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22216 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22230 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22305 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22420 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22490 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22519 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22572 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22597 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22656 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22668 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22920 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22924 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23707 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23720 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23741 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23772 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23992 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23993 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23995 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24004 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24005 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24007 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24010 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24011 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24017 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24028 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24029 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24042 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24075 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24089 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24109 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24132 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24156 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24177 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24192 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24212 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24238 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24248 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24272 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24285 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24311 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24848 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24854 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24856 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24875 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24933 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24937 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24943 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24951 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24963 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25167 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25170 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25173 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25174 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25175 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25201 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25208 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25220 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25229 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25249 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25272 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25278 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25282 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25301 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25339 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25383 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25417 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25419 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25420 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25426 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25428 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25440 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25453 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25465 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25476 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25495 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25508 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25530 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25537 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25549 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25554 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25599 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25627 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25642 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25679 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25747 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25967 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25992 | 14 | — | 0380-user-definitions.js |
| noteNames | 26007 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26026 | 8 | — | 0380-user-definitions.js |
| noArgument | 26035 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26036 | 27 | — | 0380-user-definitions.js |
| renameDef | 26067 | 9 | — | 0380-user-definitions.js |
| defsNow | 26077 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26083 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26099 | 1 | — | 0380-user-definitions.js |
| openDefs | 26100 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26244 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26252 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26271 | 9 | — | 0390-exchange-rates.js |
| openRates | 26280 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26314 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26324 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26325 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26334 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26345 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26355 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26399 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26420 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26432 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26445 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26458 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26459 | 28 | — | 0400-history-search-selection.js |
| selKey | 26492 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26493 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26517 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26542 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26550 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26579 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26587 | 12 | — | 0400-history-search-selection.js |
| selMore | 26599 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26672 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26677 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26689 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26690 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26706 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26715 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26740 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26765 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26779 | 7 | — | 0410-memory-keys.js |
| showMemory | 26786 | 9 | — | 0410-memory-keys.js |
| memOp | 26801 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26818 | 3 | — | 0410-memory-keys.js |
| memAdd | 26821 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26880 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26885 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26902 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26912 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26918 | 5 | — | 0420-what-is-new.js |
| closeNews | 26925 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26926 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26977 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27000 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27001 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27004 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27015 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27017 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27046 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27056 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27061 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27070 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27120 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27122 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27138 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27147 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27156 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27174 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27196 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27214 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27223 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27240 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27243 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27249 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27258 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27268 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27279 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27303 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27324 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27325 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27339 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27345 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27351 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27366 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27470 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27477 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27505 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27511 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27520 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27527 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27534 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27536 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27542 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27547 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27552 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27553 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27554 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27563 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27568 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27579 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27586 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27610 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27613 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27630 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27661 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27668 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27671 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27674 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27678 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27689 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27708 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27927 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27945 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27947 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27955 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27958 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27967 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27974 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27981 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28009 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28010 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28014 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28026 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28040 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28102 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28135 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28223 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28236 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28269 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28333 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28335 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28373 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28380 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28382 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28383 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28385 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28385 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28387 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28389 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28392 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28396 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28396 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28398 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28399 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28400 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28402 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28404 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28417 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28421 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28422 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28426 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28485 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28495 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28505 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28603 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28677 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28726 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28800 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28840 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28846 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28904 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28911 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28913 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28933 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28934 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28935 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28937 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28940 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28941 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28987 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29002 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29006 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29012 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29018 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29064 | 1 | — | 0450-conversion.js |
| fuelFrom | 29065 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29068 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29087 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29089 | 5 | — | 0460-statistics-1.js |
| statNum | 29095 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29110 | 5 | — | 0460-statistics-1.js |
| statVal | 29119 | 4 | — | 0460-statistics-1.js |
| statPlain | 29131 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29142 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29154 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29166 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29179 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29186 | 4 | — | 0460-statistics-1.js |
| statMedian | 29196 | 1 | — | 0460-statistics-1.js |
| statSum | 29200 | 5 | — | 0460-statistics-1.js |
| statOne | 29206 | 17 | — | 0460-statistics-1.js |
| allSame | 29226 | 1 | — | 0460-statistics-1.js |
| statLine | 29229 | 17 | — | 0460-statistics-1.js |
| statR2 | 29248 | 10 | — | 0460-statistics-1.js |
| statModels | 29259 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29378 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29391 | 20 | — | 0460-statistics-1.js |
| slipKey | 29439 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29441 | 155 | — | 0460-statistics-1.js |
| importDecode | 29611 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29628 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29649 | 7 | — | 0460-statistics-1.js |
| importParse | 29657 | 33 | — | 0460-statistics-1.js |
| importFailText | 29690 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29701 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29716 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29791 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29815 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29821 | 2 | — | 0460-statistics-1.js |
| noteWord | 29825 | 1 | — | 0460-statistics-1.js |
| noteUses | 29827 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29841 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30515 | 9 | — | 0460-statistics-1.js |
| DISTS | 30525 | 7 | — | 0460-statistics-1.js |
| distCheck | 30534 | 7 | — | 0460-statistics-1.js |
| distPdf | 30542 | 14 | — | 0460-statistics-1.js |
| distMoments | 30577 | 7 | — | 0470-statistics-2.js |
| distRange | 30584 | 8 | — | 0470-statistics-2.js |
| distExpr | 30598 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30615 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30658 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30686 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30702 | 8 | — | 0470-statistics-2.js |
| tickNum | 30710 | 1 | — | 0470-statistics-2.js |
| binStep | 30714 | 10 | — | 0470-statistics-2.js |
| statPoly | 30725 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30746 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30748 | 1 | — | 0470-statistics-2.js |
| statsNow | 30754 | 1 | — | 0470-statistics-2.js |
| statsWith | 30761 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30773 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30796 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30810 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31548 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31935 | 1 | — | 0480-tools-1.js |
| toolMatches | 31936 | 6 | — | 0480-tools-1.js |
| toolTexts | 31947 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31960 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31969 | 4 | — | 0480-tools-1.js |
| toolMoment | 31978 | 1 | — | 0480-tools-1.js |
| toolCopy | 31979 | 1 | — | 0480-tools-1.js |
| toolKeep | 31980 | 1 | — | 0480-tools-1.js |
| toolMemo | 31982 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31983 | 1 | — | 0480-tools-1.js |
| itApi | 31984 | 8 | — | 0480-tools-1.js |
| loadCAD | 31993 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31999 | 4 | — | 0480-tools-1.js |
| cadApi | 32003 | 12 | — | 0480-tools-1.js |
| openCAD | 32015 | 4 | — | 0480-tools-1.js |
| pickCad | 32021 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32046 | 8 | — | 0480-tools-1.js |
| cadArrived | 32054 | 26 | — | 0480-tools-1.js |
| loadAR | 32081 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32084 | 4 | — | 0480-tools-1.js |
| arApi | 32090 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32097 | 3 | — | 0480-tools-1.js |
| loadTech | 32103 | 4 | — | 0480-tools-1.js |
| jsonOf | 32107 | 1 | — | 0480-tools-1.js |
| techApi | 32108 | 23 | — | 0480-tools-1.js |
| openTech | 32131 | 3 | — | 0480-tools-1.js |
| addToolLine | 32136 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32150 | 1 | — | 0480-tools-1.js |
| itKindOf | 32155 | 15 | — | 0480-tools-1.js |
| itWork | 32170 | 4 | — | 0480-tools-1.js |
| itPreview | 32175 | 8 | — | 0480-tools-1.js |
| itCommit | 32184 | 8 | — | 0480-tools-1.js |
| updateItBand | 32195 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32211 | 3 | — | 0480-tools-1.js |
| useTool | 32214 | 11 | — | 0480-tools-1.js |
| toolRow | 32225 | 5 | — | 0480-tools-1.js |
| openTools | 32230 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32296 | 2 | — | 0480-tools-1.js |
| PV | 32299 | 23 | — | 0480-tools-1.js |
| PHYS | 32324 | 144 | — | 0480-tools-1.js |
| sigDigits | 32469 | 8 | — | 0480-tools-1.js |
| sigRound | 32479 | 13 | — | 0480-tools-1.js |
| unitShow | 32493 | 1 | — | 0480-tools-1.js |
| supNum | 32494 | 1 | — | 0480-tools-1.js |
| unitDim | 32497 | 8 | — | 0480-tools-1.js |
| physValue | 32507 | 15 | — | 0480-tools-1.js |
| physParse | 32523 | 6 | — | 0480-tools-1.js |
| physSolve | 32530 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32571 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32772 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32773 | 1 | — | 0480-tools-1.js |
| prRng | 32776 | 5 | — | 0480-tools-1.js |
| prGcd | 32781 | 1 | — | 0480-tools-1.js |
| prQ | 32782 | 1 | — | 0480-tools-1.js |
| prQtext | 32783 | 1 | — | 0480-tools-1.js |
| prPoly | 32786 | 9 | — | 0480-tools-1.js |
| prMake | 32796 | 75 | — | 0480-tools-1.js |
| prSteps | 32872 | 1 | — | 0480-tools-1.js |
| prAsk | 32873 | 6 | — | 0480-tools-1.js |
| prAnswer | 32880 | 8 | — | 0480-tools-1.js |
| prParts | 32889 | 7 | — | 0480-tools-1.js |
| prJudge | 32897 | 23 | — | 0480-tools-1.js |
| prHint | 32921 | 11 | — | 0480-tools-1.js |
| prRedo | 32932 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32933 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32934 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32938 | 2 | — | 0480-tools-1.js |
| prIsIT | 32940 | 1 | — | 0480-tools-1.js |
| prSub | 32941 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32942 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32943 | 76 | — | 0480-tools-1.js |
| prAskIT | 33019 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33045 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33057 | 18 | — | 0480-tools-1.js |
| prHintIT | 33076 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33104 | 32 | — | 0480-tools-1.js |
| itGoName | 33252 | 6 | — | 0490-tools-2.js |
| itGo | 33258 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33263 | 23 | — | 0490-tools-2.js |
| openITIndex | 33286 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33300 | 13 | — | 0490-tools-2.js |
| prPrint | 33313 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33323 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33433 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33517 | 1 | — | 0490-tools-2.js |
| cardOf | 33526 | 1 | — | 0490-tools-2.js |
| levelName | 33527 | 1 | — | 0490-tools-2.js |
| openLearn | 33528 | 30 | — | 0490-tools-2.js |
| cardGraph | 33559 | 34 | — | 0490-tools-2.js |
| cardExample | 33597 | 18 | — | 0490-tools-2.js |
| cardSection | 33615 | 1 | — | 0490-tools-2.js |
| symLearned | 33632 | 1 | — | 0490-tools-2.js |
| symDictInto | 33633 | 26 | — | 0490-tools-2.js |
| symExample | 33663 | 7 | — | 0490-tools-2.js |
| symSlider | 33671 | 25 | — | 0490-tools-2.js |
| openSymCard | 33697 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33724 | 33 | — | 0490-tools-2.js |
| openCard | 33758 | 34 | — | 0490-tools-2.js |
| autoArgs | 33793 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33803 | 27 | — | 0490-tools-2.js |
| keyWhere | 33834 | 8 | — | 0490-tools-2.js |
| howShown | 33842 | 1 | — | 0490-tools-2.js |
| howGo | 33843 | 1 | — | 0490-tools-2.js |
| howRow | 33844 | 9 | — | 0490-tools-2.js |
| cardForLine | 33854 | 24 | — | 0490-tools-2.js |
| cardKeys | 33879 | 1 | — | 0490-tools-2.js |
| cardHow | 33884 | 7 | — | 0490-tools-2.js |
| lsE | 33892 | 1 | — | 0490-tools-2.js |
| lsS | 33893 | 1 | — | 0490-tools-2.js |
| ownText | 33895 | 1 | — | 0490-tools-2.js |
| lessonFill | 33906 | 10 | — | 0490-tools-2.js |
| prHow | 33918 | 1 | — | 0490-tools-2.js |
| unitSheet | 33921 | 10 | — | 0490-tools-2.js |
| newestLine | 33934 | 1 | — | 0490-tools-2.js |
| openToolId | 33935 | 1 | — | 0490-tools-2.js |
| open3dTry | 33936 | 7 | — | 0490-tools-2.js |
| needLine | 33943 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33944 | 36 | — | 0490-tools-2.js |
| openAppCard | 33980 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33999 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34004 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34012 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34024 | 8 | — | 0500-lists.js |
| openLists | 34032 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34042 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34109 | 2 | — | 0510-result-actions.js |
| copyActs | 34111 | 1 | — | 0510-result-actions.js |
| valueSheet | 34112 | 6 | — | 0510-result-actions.js |
| resultSheet | 34126 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34139 | 7 | — | 0510-result-actions.js |
| keepResult | 34153 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34326 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34531 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34568 | 11 | — | 0520-settings.js |
| fitBar | 34585 | 8 | — | 0520-settings.js |
| fitEntry | 34607 | 12 | — | 0520-settings.js |
| fieldInSight | 34620 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34630 | 10 | — | 0520-settings.js |
| precisionSheet | 34641 | 14 | — | 0520-settings.js |
| cycle | 34655 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34681 | 5 | — | 0530-about.js |
| shareApp | 34687 | 6 | — | 0530-about.js |
| sendFeedback | 34695 | 9 | — | 0530-about.js |
| openAbout | 34704 | 51 | — | 0530-about.js |
| loadLicenses | 34756 | 10 | — | 0530-about.js |
| openLicenses | 34766 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34796 | 1 | — | 0540-pro.js |
| proPrompt | 34802 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34839 | 5 | — | 0540-pro.js |
| openTerms | 34847 | 1 | — | 0540-pro.js |
| cautionLine | 34853 | 4 | — | 0540-pro.js |
| joinSentences | 34858 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34863 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34875 | 1 | — | 0540-pro.js |
| PRO_LINE | 34877 | 24 | — | 0540-pro.js |
| PRO_INFO | 34902 | 32 | — | 0540-pro.js |
| proFeatures | 34938 | 7 | — | 0540-pro.js |
| proIco | 34968 | 6 | — | 0540-pro.js |
| freeFeatures | 34975 | 6 | — | 0540-pro.js |
| openPro | 34981 | 7 | — | 0540-pro.js |
| proStrip | 34992 | 18 | — | 0540-pro.js |
| fillPro | 35010 | 78 | — | 0540-pro.js |
| buyPro | 35088 | 4 | — | 0540-pro.js |
| restorePro | 35092 | 5 | — | 0540-pro.js |
| proChanged | 35098 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35114 | 30 | — | 0550-export.js |
| plainNumber | 35149 | 4 | — | 0550-export.js |
| clearHistImport | 35161 | 4 | histImport | 0550-export.js |
| importHistory | 35165 | 6 | histImport | 0550-export.js |
| csvContext | 35186 | 6 | — | 0550-export.js |
| readContext | 35192 | 13 | — | 0550-export.js |
| mapSnapshot | 35205 | 1 | — | 0550-export.js |
| fitFormOk | 35210 | 1 | — | 0550-export.js |
| histArith | 35211 | 1 | — | 0550-export.js |
| histValueOk | 35212 | 1 | — | 0550-export.js |
| saysExact | 35215 | 1 | — | 0550-export.js |
| keptValueOk | 35216 | 1 | — | 0550-export.js |
| histDec | 35224 | 1 | — | 0550-export.js |
| histKindCell | 35232 | 1 | — | 0550-export.js |
| histValueCell | 35239 | 1 | — | 0550-export.js |
| histSolFits | 35242 | 9 | — | 0550-export.js |
| histValueFits | 35254 | 21 | — | 0550-export.js |
| histToolFromFile | 35279 | 15 | — | 0550-export.js |
| withZeros | 35296 | 1 | — | 0550-export.js |
| histKeyExpr | 35297 | 1 | — | 0550-export.js |
| histFromComma | 35299 | 7 | — | 0550-export.js |
| histFromFile | 35310 | 6 | — | 0550-export.js |
| histExprFromFile | 35319 | 4 | — | 0550-export.js |
| histMinute | 35325 | 1 | — | 0550-export.js |
| histFileSame | 35338 | 23 | — | 0550-export.js |
| histAnswerKey | 35364 | 6 | — | 0550-export.js |
| histSameLine | 35373 | 2 | — | 0550-export.js |
| renumberRead | 35379 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35394 | 6 | — | 0550-export.js |
| parseHistoryFile | 35401 | 91 | — | 0550-export.js |
| histCsvKey | 35517 | 1 | — | 0550-export.js |
| readHistoryFile | 35526 | 85 | histPinned | 0550-export.js |
| historyFileText | 35615 | 1 | — | 0550-export.js |
| exportHistory | 35618 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35649 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35654 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35662 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35672 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35678 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35687 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35705 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35735 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35758 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35765 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35800 | 7 | — | 0570-back-pause.js |
| resetKeys | 35811 | 5 | — | 0570-back-pause.js |
| resetSheet | 35816 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35841 | 12 | — | 0570-back-pause.js |
| undoReady | 35855 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35859 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35861 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35864 | 7 | — | 0570-back-pause.js |
| resetAll | 35871 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35901 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35910 | 23 | — | 0570-back-pause.js |
| defsOf | 35933 | 1 | — | 0570-back-pause.js |
| namesGone | 35935 | 10 | — | 0570-back-pause.js |
| putBackLater | 35948 | 7 | — | 0570-back-pause.js |
| lostSheet | 35957 | 10 | — | 0570-back-pause.js |
| resetUndo | 35967 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36028 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36037 | 4 | — | 0570-back-pause.js |
| plainObj | 36041 | 1 | — | 0570-back-pause.js |
| keptInner | 36043 | 1 | — | 0570-back-pause.js |
| nameOk | 36045 | 1 | — | 0570-back-pause.js |
| textOk | 36046 | 1 | — | 0570-back-pause.js |
| defVarOk | 36047 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36048 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36051 | 2 | — | 0570-back-pause.js |
| backupValue | 36054 | 57 | — | 0570-back-pause.js |
| backupCheck | 36114 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36163 | 4 | — | 0570-back-pause.js |
| utf8Size | 36188 | 10 | — | 0570-back-pause.js |
| megabytes | 36198 | 1 | — | 0570-back-pause.js |
| groupedInt | 36199 | 1 | — | 0570-back-pause.js |
| backupOver | 36201 | 35 | — | 0570-back-pause.js |
| backupData | 36237 | 24 | — | 0570-back-pause.js |
| backupExport | 36261 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36298 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36312 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36330 | 13 | — | 0570-back-pause.js |
| backupArrived | 36344 | 7 | — | 0570-back-pause.js |
| backupSheet | 36352 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36382 | 1 | — | 0570-back-pause.js |
| defineEach | 36384 | 12 | — | 0570-back-pause.js |
| backupApply | 36396 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36447 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36448 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36481 | 3 | — | 0580-boot.js |
| activeSkin | 36484 | 1 | — | 0580-boot.js |
| skinFace | 36486 | 6 | — | 0580-boot.js |
| openSettingAt | 36493 | 8 | — | 0580-boot.js |
| openThemes | 36502 | 5 | — | 0580-boot.js |
| closeSkinTip | 36512 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36513 | 21 | skinTip | 0580-boot.js |
| tellBars | 36537 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36547 | 7 | — | 0580-boot.js |
| addKeyHint | 36555 | 4 | — | 0580-boot.js |
| syncKeyHints | 36559 | 6 | — | 0580-boot.js |
| fitKeyHints | 36567 | 13 | — | 0580-boot.js |
| applyTheme | 36581 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36612 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36636 | 20 | — | 0580-boot.js |
| chooseLanguage | 36659 | 5 | — | 0580-boot.js |
| langAutoLabel | 36665 | 5 | — | 0580-boot.js |
| langAutoNote | 36670 | 1 | — | 0580-boot.js |
| setLanguage | 36671 | 25 | — | 0580-boot.js |
| boot | 36720 | 28 | — | 0580-boot.js |
| startupMark | 36753 | 8 | — | 0580-boot.js |
| startEngine | 36761 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
