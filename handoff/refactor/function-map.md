# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,773、ページの関数の一番上の関数 1,623、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22879 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30765 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29796 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24266 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5152 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22623 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25702 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27663 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13502 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34281 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16433 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24918 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21709 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32526 | 193 | tools | 0480-tools-1.js |
| openWhole | 8889 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19027 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31503 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20702 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19793 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16656 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21501 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29396 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11240 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32279 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17219 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26055 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16178 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4628 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15930 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14205 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11403 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1725 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2717 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27897 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10619 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1732 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2222 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2458 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26225 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8018 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2682 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26353 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29669 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1729 | 47 | 2 | keepLine, releaseKept |
| histSel | 1707 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1734 | 7 | 2 | liveCell, liveCellOff |
| page | 2016 | 7 | 2 | setPage, settingsChanged |
| sugData | 12323 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1709 | 5 | 2 | memAdd, memOp |
| backupTip | 36401 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1707 | 4 | 2 | closeNews, showNews |
| fromBand | 1735 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5118 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5118 | 3 | 2 | commit, commitWork |
| skinTip | 36466 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1707 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1734 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1805 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1733 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5118 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11780 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12323 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35113 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27101 | 4 | 1 | digitsMark |
| histReveal | 1738 | 3 | 1 | revealHistLine |
| pinch | 1865 | 3 | 1 | bindPinch |
| engineName | 34626 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1733 | 2 | 1 | showPreview |
| progEl | 2394 | 2 | 1 | progBand |
| previewTimer | 3291 | 2 | 1 | exprChanged |
| busyTimer | 5118 | 2 | 1 | commitWork |
| flashTimer | 5435 | 2 | 1 | flashRecorded |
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
| isMisplaced | 4349 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4350 | 6 | — | 0090-elements-2.js |
| kindText | 4388 | 7 | — | 0090-elements-2.js |
| localMessage | 4397 | 15 | — | 0090-elements-2.js |
| sayable | 4420 | 1 | — | 0090-elements-2.js |
| POLE | 4421 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4422 | 1 | — | 0090-elements-2.js |
| typedCall | 4424 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4428 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4439 | 1 | — | 0100-giac-1.js |
| casKind | 4443 | 4 | — | 0100-giac-1.js |
| lateReply | 4447 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4449 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4460 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4461 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4471 | 7 | — | 0100-giac-1.js |
| casHint | 4479 | 13 | — | 0100-giac-1.js |
| casLoad | 4495 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4499 | 9 | — | 0100-giac-1.js |
| casFailText | 4510 | 1 | — | 0100-giac-1.js |
| casPlain | 4517 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4518 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4523 | 6 | — | 0100-giac-1.js |
| casChecks | 4532 | 1 | — | 0100-giac-1.js |
| casSame | 4533 | 1 | — | 0100-giac-1.js |
| casClose | 4533 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4534 | 1 | — | 0100-giac-1.js |
| casCheck | 4534 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4541 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4571 | 21 | — | 0100-giac-1.js |
| casAngled | 4597 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4603 | 12 | — | 0100-giac-1.js |
| casSigned | 4618 | 9 | — | 0100-giac-1.js |
| casTry | 4628 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4774 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4797 | 64 | — | 0100-giac-1.js |
| whyNone | 4862 | 6 | — | 0100-giac-1.js |
| topArgs | 4869 | 10 | — | 0100-giac-1.js |
| orderNote | 4881 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4884 | 1 | — | 0100-giac-1.js |
| engineForm | 4885 | 1 | — | 0100-giac-1.js |
| exactAgain | 4896 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4907 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4945 | 15 | — | 0100-giac-1.js |
| quantityName | 4960 | 1 | — | 0100-giac-1.js |
| dimText | 4962 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4974 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4979 | 25 | — | 0100-giac-1.js |
| showPreview | 5012 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5024 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5025 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5026 | 36 | — | 0100-giac-1.js |
| inchHint | 5065 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5076 | 1 | — | 0100-giac-1.js |
| symbolNote | 5079 | 20 | — | 0100-giac-1.js |
| inchNote | 5099 | 11 | — | 0100-giac-1.js |
| cutMessage | 5111 | 6 | — | 0100-giac-1.js |
| commit | 5133 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5149 | 3 | — | 0100-giac-1.js |
| commitWork | 5152 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5429 | 1 | — | 0100-giac-1.js |
| keptStale | 5430 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5432 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5436 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5443 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5489 | 19 | — | 0100-giac-1.js |
| releaseKept | 5510 | 31 | kept | 0100-giac-1.js |
| keptCut | 5547 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5598 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5622 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5632 | 16 | — | 0100-giac-1.js |
| definitionMade | 5648 | 24 | — | 0100-giac-1.js |
| setInput | 5672 | 11 | — | 0100-giac-1.js |
| hasAns | 5689 | 1 | — | 0110-giac-2.js |
| ansResolved | 5690 | 14 | — | 0110-giac-2.js |
| ansAgain | 5709 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5733 | 7 | — | 0110-giac-2.js |
| announce | 5765 | 7 | — | 0110-giac-2.js |
| formBoxes | 5798 | 1 | — | 0110-giac-2.js |
| cfRow | 5800 | 1 | — | 0110-giac-2.js |
| cfCol | 5801 | 1 | — | 0110-giac-2.js |
| cfOp | 5802 | 1 | — | 0110-giac-2.js |
| cfBig | 5803 | 1 | — | 0110-giac-2.js |
| cfT | 5804 | 1 | — | 0110-giac-2.js |
| cfLbl | 5805 | 1 | — | 0110-giac-2.js |
| textWidth | 5905 | 1 | — | 0110-giac-2.js |
| cfTeX | 5907 | 1 | — | 0110-giac-2.js |
| renderTeX | 5908 | 4 | — | 0110-giac-2.js |
| scanBox | 5916 | 11 | — | 0110-giac-2.js |
| boxText | 5928 | 5 | — | 0110-giac-2.js |
| isName | 5933 | 1 | — | 0110-giac-2.js |
| asUnknown | 5936 | 5 | — | 0110-giac-2.js |
| formUnknown | 5944 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5946 | 9 | — | 0110-giac-2.js |
| formVar | 5956 | 5 | — | 0110-giac-2.js |
| formValue | 5961 | 10 | — | 0110-giac-2.js |
| eqNames | 5972 | 4 | — | 0110-giac-2.js |
| countEq | 5976 | 1 | — | 0110-giac-2.js |
| formProblems | 5978 | 36 | — | 0110-giac-2.js |
| formMissing | 6015 | 9 | — | 0110-giac-2.js |
| openForm | 6025 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6148 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6210 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6234 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6284 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6288 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6323 | 7 | — | 0110-giac-2.js |
| showCellPos | 6330 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6335 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6363 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6373 | 1 | — | 0110-giac-2.js |
| buildEquations | 6374 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6408 | 2 | — | 0110-giac-2.js |
| removeEquation | 6410 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6421 | 6 | — | 0110-giac-2.js |
| eqSide | 6428 | 5 | — | 0110-giac-2.js |
| solveExpr | 6433 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6447 | 4 | — | 0110-giac-2.js |
| closeForm | 6451 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6463 | 4 | — | 0110-giac-2.js |
| focusBox | 6470 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6479 | 11 | — | 0110-giac-2.js |
| formEnter | 6493 | 17 | — | 0110-giac-2.js |
| formChanged | 6510 | 68 | — | 0110-giac-2.js |
| revealResult | 6582 | 14 | — | 0110-giac-2.js |
| formInsert | 6597 | 17 | — | 0110-giac-2.js |
| formCalculate | 6614 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6647 | 8 | — | 0110-giac-2.js |
| formRestore | 6655 | 8 | — | 0110-giac-2.js |
| formRemember | 6664 | 19 | — | 0110-giac-2.js |
| keepDraft | 6686 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6691 | 5 | — | 0110-giac-2.js |
| formStep | 6697 | 14 | — | 0110-giac-2.js |
| formClear | 6711 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6722 | 23 | — | 0110-giac-2.js |
| matrixCells | 6746 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6756 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6769 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6786 | 11 | — | 0110-giac-2.js |
| pasteValue | 6799 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6807 | 10 | — | 0110-giac-2.js |
| pastedValues | 6818 | 12 | — | 0110-giac-2.js |
| pasteText | 6832 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6838 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6905 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6914 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6943 | 27 | — | 0110-giac-2.js |
| parseBlock | 6970 | 17 | — | 0110-giac-2.js |
| formPaste | 6987 | 42 | — | 0110-giac-2.js |
| splitTop | 7031 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7042 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7085 | 9 | — | 0110-giac-2.js |
| hasX | 7100 | 1 | — | 0110-giac-2.js |
| r6 | 7101 | 1 | — | 0110-giac-2.js |
| eqVars | 7102 | 4 | — | 0110-giac-2.js |
| formGraphable | 7106 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7126 | 12 | — | 0110-giac-2.js |
| around | 7138 | 1 | — | 0110-giac-2.js |
| pairText | 7139 | 1 | — | 0110-giac-2.js |
| formGraph | 7140 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7224 | 11 | — | 0120-giac-3.js |
| plotSystem | 7236 | 15 | — | 0120-giac-3.js |
| matrixRows | 7262 | 15 | — | 0120-giac-3.js |
| graphRoute | 7277 | 39 | — | 0120-giac-3.js |
| graphOf | 7316 | 23 | — | 0120-giac-3.js |
| graphLabel | 7340 | 2 | — | 0120-giac-3.js |
| plottable | 7347 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7356 | 1 | — | 0120-giac-3.js |
| beforeClose | 7358 | 4 | — | 0120-giac-3.js |
| selectBox | 7364 | 17 | — | 0120-giac-3.js |
| firstPart | 7383 | 1 | — | 0120-giac-3.js |
| referenceParts | 7397 | 1 | — | 0120-giac-3.js |
| referenceText | 7398 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7399 | 1 | — | 0120-giac-3.js |
| lineRefs | 7401 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7402 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7429 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7436 | 20 | — | 0120-giac-3.js |
| putAns | 7459 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7470 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7472 | 1 | — | 0120-giac-3.js |
| rowValue | 7503 | 8 | — | 0120-giac-3.js |
| insertText | 7514 | 1 | — | 0120-giac-3.js |
| wrapValue | 7515 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7518 | 7 | — | 0120-giac-3.js |
| roundHowText | 7526 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7532 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7538 | 1 | — | 0120-giac-3.js |
| sureZeros | 7543 | 5 | — | 0120-giac-3.js |
| farFrom | 7549 | 8 | — | 0120-giac-3.js |
| halfUlp | 7558 | 1 | — | 0120-giac-3.js |
| keptValue | 7566 | 7 | — | 0120-giac-3.js |
| applyUnc | 7575 | 1 | — | 0120-giac-3.js |
| settlePM | 7580 | 1 | — | 0120-giac-3.js |
| settleUnc | 7585 | 22 | — | 0120-giac-3.js |
| pmRight | 7624 | 1 | — | 0120-giac-3.js |
| lossKind | 7625 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7640 | 1 | — | 0120-giac-3.js |
| lossFound | 7643 | 18 | — | 0120-giac-3.js |
| settleLoss | 7663 | 34 | — | 0120-giac-3.js |
| lossPreview | 7699 | 6 | — | 0120-giac-3.js |
| decParts | 7707 | 1 | — | 0120-giac-3.js |
| sigDigits | 7709 | 1 | — | 0120-giac-3.js |
| roundSig | 7711 | 1 | — | 0120-giac-3.js |
| decAgree | 7713 | 1 | — | 0120-giac-3.js |
| curPrecision | 7715 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7719 | 1 | — | 0120-giac-3.js |
| ansBack | 7735 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7753 | 1 | — | 0120-giac-3.js |
| bigGet | 7759 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7762 | 1 | — | 0120-giac-3.js |
| bigTried | 7763 | 1 | — | 0120-giac-3.js |
| hpGet | 7764 | 1 | — | 0120-giac-3.js |
| selUnc | 7768 | 5 | — | 0120-giac-3.js |
| lineUsable | 7774 | 1 | — | 0120-giac-3.js |
| refApprox | 7776 | 6 | — | 0120-giac-3.js |
| refineRefs | 7786 | 36 | — | 0120-giac-3.js |
| askExact | 7828 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7836 | 10 | — | 0120-giac-3.js |
| knowSure | 7848 | 26 | — | 0120-giac-3.js |
| sureRefs | 7875 | 1 | — | 0120-giac-3.js |
| lineAgain | 7881 | 1 | — | 0120-giac-3.js |
| ungrouped | 7882 | 1 | — | 0120-giac-3.js |
| bigExact | 7883 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7924 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7936 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7942 | 4 | — | 0120-giac-3.js |
| insertResult | 7947 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7985 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7994 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7996 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8002 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8003 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8011 | 1 | — | 0120-giac-3.js |
| renderHistory | 8019 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8058 | 4 | — | 0120-giac-3.js |
| drawOlder | 8062 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8077 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8081 | 12 | — | 0120-giac-3.js |
| historyItem | 8094 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8157 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8183 | 16 | — | 0120-giac-3.js |
| oneItems | 8205 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8206 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8207 | 11 | — | 0120-giac-3.js |
| oneLines | 8218 | 14 | — | 0120-giac-3.js |
| edgeFade | 8234 | 6 | — | 0120-giac-3.js |
| fadeSel | 8244 | 1 | — | 0120-giac-3.js |
| fadesIn | 8245 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8258 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8267 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8293 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8344 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8345 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8353 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8387 | 93 | — | 0120-giac-3.js |
| functionOfX | 8483 | 8 | — | 0120-giac-3.js |
| outerParens | 8492 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8511 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8570 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8580 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8590 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8603 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8607 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8619 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8621 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8634 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8637 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8657 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8663 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8664 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8671 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8701 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8702 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8706 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8724 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8842 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8889 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9075 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9137 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9169 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9190 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10304 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10318 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10321 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10327 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10328 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10349 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10350 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10362 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10372 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10434 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10474 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10603 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10645 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10652 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10653 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10665 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10666 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10667 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10668 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10674 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10700 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10708 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10774 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10816 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10825 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10834 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10843 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10853 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10867 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10883 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10888 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10900 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10901 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10903 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10906 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10912 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10925 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10926 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10928 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10935 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10953 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10964 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10969 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10983 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10999 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11013 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11014 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11063 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11065 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11108 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11126 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11134 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11155 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11156 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11169 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11185 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11219 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11235 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11240 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11395 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11404 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11422 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11431 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11452 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11458 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11479 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11485 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11495 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11510 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11542 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11547 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11586 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11615 | 17 | — | 0150-a-line-of-the.js |
| panel | 11634 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11679 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11752 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11760 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11781 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11786 | 14 | — | 0160-examples.js |
| runStarter | 11800 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11810 | 1 | — | 0160-examples.js |
| useExample | 11952 | 5 | — | 0160-examples.js |
| openExamples | 11957 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11991 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12026 | 7 | — | 0170-catalogs.js |
| catName | 12070 | 1 | — | 0170-catalogs.js |
| openCatalog | 12189 | 73 | — | 0170-catalogs.js |
| catalogRow | 12262 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12296 | 11 | — | 0170-catalogs.js |
| useItem | 12307 | 5 | — | 0170-catalogs.js |
| unitText | 12349 | 5 | — | 0170-catalogs.js |
| loadSugData | 12354 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12361 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12389 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12405 | 15 | — | 0170-catalogs.js |
| unitsIn | 12422 | 14 | — | 0170-catalogs.js |
| unitNote | 12436 | 1 | — | 0170-catalogs.js |
| conversionChips | 12471 | 13 | — | 0170-catalogs.js |
| nameChips | 12486 | 40 | — | 0170-catalogs.js |
| unitCategory | 12527 | 4 | — | 0170-catalogs.js |
| showSuggest | 12531 | 11 | — | 0170-catalogs.js |
| applySuggest | 12543 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12564 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12606 | 62 | — | 0170-catalogs.js |
| argContext | 12673 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12691 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12727 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12755 | 1 | — | 0180-plot.js |
| topParts | 12757 | 12 | — | 0180-plot.js |
| topEquals | 12770 | 9 | — | 0180-plot.js |
| polarText | 12780 | 1 | — | 0180-plot.js |
| lineItems | 12782 | 28 | — | 0180-plot.js |
| equal2dKey | 12814 | 1 | — | 0180-plot.js |
| equal2dFor | 12815 | 9 | — | 0180-plot.js |
| plotItems | 12824 | 7 | — | 0180-plot.js |
| itemDefines | 12834 | 1 | — | 0180-plot.js |
| boxKind | 12849 | 1 | — | 0180-plot.js |
| tRange | 12851 | 1 | — | 0180-plot.js |
| sampleCurve | 12853 | 27 | — | 0180-plot.js |
| marchCells | 12882 | 48 | — | 0180-plot.js |
| gridAxis | 12930 | 1 | — | 0180-plot.js |
| computeImplicit | 12932 | 50 | — | 0180-plot.js |
| implicitWindow | 12983 | 8 | — | 0180-plot.js |
| shownExpr | 12994 | 1 | — | 0180-plot.js |
| setItems | 12995 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13035 | 1 | — | 0190-sliders.js |
| sliderLetters | 13037 | 10 | — | 0190-sliders.js |
| withSliders | 13048 | 8 | — | 0190-sliders.js |
| sliderOf | 13059 | 9 | — | 0190-sliders.js |
| sliderSet | 13068 | 5 | — | 0190-sliders.js |
| sliderValues | 13073 | 5 | — | 0190-sliders.js |
| sliderShown | 13078 | 1 | — | 0190-sliders.js |
| sliderBox | 13081 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13209 | 22 | — | 0190-sliders.js |
| sliderGif | 13233 | 39 | — | 0190-sliders.js |
| frameWithBand | 13273 | 12 | — | 0190-sliders.js |
| closedCurve | 13287 | 6 | — | 0190-sliders.js |
| selfCrossings | 13299 | 35 | — | 0190-sliders.js |
| crossesItself | 13334 | 38 | — | 0190-sliders.js |
| overlapShare | 13375 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13411 | 1 | — | 0190-sliders.js |
| curveValue | 13412 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13428 | 23 | — | 0190-sliders.js |
| computeCurves | 13451 | 12 | — | 0190-sliders.js |
| curvesBox | 13464 | 8 | — | 0190-sliders.js |
| drawCurves | 13472 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13492 | 10 | — | 0190-sliders.js |
| openPlot | 13502 | 207 | — | 0190-sliders.js |
| openPlotWith | 13717 | 30 | — | 0190-sliders.js |
| askEngine | 13752 | 4 | — | 0190-sliders.js |
| askNumber | 13761 | 4 | — | 0190-sliders.js |
| askText | 13767 | 1 | — | 0190-sliders.js |
| withoutC | 13771 | 8 | — | 0190-sliders.js |
| applyPending | 13780 | 45 | — | 0190-sliders.js |
| compute | 13825 | 98 | — | 0190-sliders.js |
| autoView | 13923 | 50 | — | 0190-sliders.js |
| ctlRoom | 13974 | 4 | — | 0190-sliders.js |
| withoutRoom | 13979 | 5 | — | 0190-sliders.js |
| gifRoom | 13985 | 5 | — | 0190-sliders.js |
| niceStep | 13990 | 6 | — | 0190-sliders.js |
| engineNum | 13998 | 3 | — | 0190-sliders.js |
| fmt | 14002 | 7 | — | 0190-sliders.js |
| gridValues | 14011 | 8 | — | 0190-sliders.js |
| viewOk | 14020 | 4 | — | 0190-sliders.js |
| draw | 14024 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14135 | 27 | — | 0190-sliders.js |
| shortValue | 14164 | 10 | — | 0190-sliders.js |
| zoom | 14174 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14205 | 134 | — | 0190-sliders.js |
| showPoint | 14339 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14365 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14413 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14414 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14419 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14435 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14439 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14440 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14455 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14484 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14494 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14515 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14567 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14571 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14572 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14574 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14578 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14589 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14600 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14610 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14636 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14652 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14673 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14680 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14687 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14706 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14724 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14726 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14739 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14766 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14768 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14773 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14786 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14794 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14796 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14816 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14839 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14845 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14852 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14871 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14902 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14914 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14927 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14929 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14934 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14940 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14941 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14943 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14944 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14951 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14962 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14990 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15058 | 62 | — | 0230-area.js |
| syncAreaBox | 15121 | 8 | — | 0230-area.js |
| setAreaOpen | 15131 | 11 | — | 0230-area.js |
| revToggled | 15144 | 11 | — | 0230-area.js |
| revFailed | 15163 | 6 | — | 0230-area.js |
| revLit | 15169 | 1 | — | 0230-area.js |
| revTo3d | 15170 | 25 | — | 0230-area.js |
| revHint | 15197 | 13 | — | 0230-area.js |
| revReady | 15212 | 7 | — | 0230-area.js |
| buildShapes | 15223 | 27 | — | 0230-area.js |
| buildShapes2d | 15250 | 1 | — | 0230-area.js |
| drawShape2d | 15253 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15265 | 23 | — | 0230-area.js |
| areaG | 15288 | 1 | — | 0230-area.js |
| areaTyped | 15292 | 1 | — | 0230-area.js |
| areaPairChanged | 15293 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15365 | 16 | — | 0230-area.js |
| findCrossings | 15385 | 35 | — | 0230-area.js |
| crossingsOver | 15423 | 12 | — | 0230-area.js |
| niceNumber | 15437 | 14 | — | 0230-area.js |
| short | 15451 | 1 | — | 0230-area.js |
| numberPart | 15453 | 4 | — | 0230-area.js |
| splitRoots | 15458 | 8 | — | 0230-area.js |
| computeArea | 15469 | 11 | — | 0230-area.js |
| areaNotDrawn | 15481 | 10 | — | 0230-area.js |
| areaKey | 15492 | 4 | — | 0230-area.js |
| showAreaMode | 15496 | 7 | — | 0230-area.js |
| setAreaMode | 15503 | 11 | — | 0230-area.js |
| revealArea | 15515 | 9 | — | 0230-area.js |
| computeAreaOnly | 15525 | 75 | — | 0230-area.js |
| seriesY | 15602 | 11 | — | 0230-area.js |
| drawArea | 15613 | 88 | — | 0230-area.js |
| fmtK | 15702 | 5 | — | 0230-area.js |
| revState | 15708 | 4 | — | 0230-area.js |
| revUndoable | 15712 | 12 | — | 0230-area.js |
| revRestore | 15724 | 7 | — | 0230-area.js |
| revOpen | 15732 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15751 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15752 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15754 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15759 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15771 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15774 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15789 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15823 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15830 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15838 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15859 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15869 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15873 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15928 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15930 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16068 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16095 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16178 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16322 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16354 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16367 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16383 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16384 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16386 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16398 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16411 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16418 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16422 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16433 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16639 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16656 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16821 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16839 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16842 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16866 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16886 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16893 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16918 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16931 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16997 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17110 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17145 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17158 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17188 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17210 | 1 | — | 0260-volume.js |
| shapeTo3d | 17212 | 7 | — | 0260-volume.js |
| buildVolume3d | 17219 | 143 | — | 0260-volume.js |
| volumeAuto | 17364 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17376 | 6 | — | 0260-volume.js |
| drawSphere | 17384 | 26 | — | 0260-volume.js |
| clearVolume | 17411 | 8 | — | 0260-volume.js |
| setVolumeShade | 17421 | 15 | — | 0260-volume.js |
| solidNow | 17444 | 7 | — | 0260-volume.js |
| showSolidValues | 17451 | 17 | — | 0260-volume.js |
| solidRefresh | 17469 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17474 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17481 | 30 | — | 0260-volume.js |
| volumeSetup | 17512 | 10 | — | 0260-volume.js |
| realRegion | 17532 | 10 | — | 0260-volume.js |
| findRealRegion | 17542 | 58 | — | 0260-volume.js |
| signChanges | 17601 | 9 | — | 0260-volume.js |
| polar | 17610 | 1 | — | 0260-volume.js |
| regionExpr | 17613 | 6 | — | 0260-volume.js |
| regionNumeric | 17621 | 10 | — | 0260-volume.js |
| regionDigits | 17632 | 1 | — | 0260-volume.js |
| regionExact | 17638 | 1 | — | 0260-volume.js |
| regionIntegral | 17641 | 9 | — | 0260-volume.js |
| aboutValue | 17651 | 1 | — | 0260-volume.js |
| computeVolume | 17654 | 32 | — | 0260-volume.js |
| encOffer | 17689 | 9 | — | 0260-volume.js |
| computeSurface | 17700 | 64 | — | 0260-volume.js |
| encD | 17787 | 1 | — | 0260-volume.js |
| encGrid | 17789 | 5 | — | 0260-volume.js |
| encParts | 17795 | 22 | — | 0260-volume.js |
| encEdge | 17819 | 14 | — | 0260-volume.js |
| nearSimples | 17834 | 12 | — | 0260-volume.js |
| nearSimple | 17846 | 1 | — | 0260-volume.js |
| shiftSq | 17848 | 1 | — | 0260-volume.js |
| encValues | 17850 | 1 | — | 0260-volume.js |
| encRound | 17852 | 39 | — | 0260-volume.js |
| encRect | 17893 | 33 | — | 0260-volume.js |
| encSum | 17928 | 28 | — | 0260-volume.js |
| encNumeric | 17958 | 6 | — | 0260-volume.js |
| encText | 17965 | 12 | — | 0260-volume.js |
| encExpr | 17979 | 13 | — | 0260-volume.js |
| encIntegral | 17994 | 20 | — | 0260-volume.js |
| encRegion | 18017 | 34 | — | 0260-volume.js |
| computeEnclosed | 18052 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18142 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18143 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18156 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18168 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18189 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18191 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18291 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18364 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18381 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18381 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18383 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18390 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18405 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18413 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18419 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18453 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18463 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18475 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18559 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18565 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18574 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18646 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18648 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18657 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18682 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18713 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18779 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18799 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18812 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18823 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18824 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18830 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18880 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18881 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18887 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18911 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18920 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18951 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18958 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18961 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18968 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18986 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18990 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19014 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19021 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19026 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19027 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19211 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19224 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19274 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19282 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19298 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19332 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19350 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19351 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19358 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19364 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19376 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19381 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19396 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19415 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19436 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19486 | 10 | — | 0290-3d-plot-1.js |
| labText | 19497 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19500 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19501 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19512 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19527 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19532 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19551 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19566 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19595 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19597 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19599 | 1 | — | 0290-3d-plot-1.js |
| digits | 19601 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19611 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19615 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19622 | 29 | — | 0290-3d-plot-1.js |
| digText | 19652 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19661 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19663 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19665 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19669 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19681 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19761 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19770 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19786 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19793 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19966 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19993 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20022 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20043 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20055 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20068 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20081 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20139 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20142 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20171 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20249 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20280 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20321 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20366 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20373 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20379 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20388 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20393 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20399 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20400 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20401 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20405 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20406 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20407 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20415 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20467 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20491 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20548 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20578 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20609 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20633 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20640 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20695 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20702 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20913 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20932 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20975 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20978 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20979 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20981 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20985 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20991 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21106 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21155 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21175 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21310 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21323 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21380 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21501 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21666 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21709 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21909 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21930 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21932 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21943 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21962 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21993 | 1 | — | 0310-3d-plot-3.js |
| pp | 21995 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21998 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22005 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22015 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22022 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22060 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22100 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22108 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22115 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22145 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22147 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22154 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22171 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22185 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22260 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22375 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22445 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22474 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22527 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22552 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22611 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22623 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22875 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22879 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23662 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23675 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23696 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23727 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23947 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23948 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23950 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23959 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23960 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23962 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23965 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23966 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23972 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23983 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23984 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23997 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24030 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24044 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24064 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24087 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24111 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24132 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24147 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24167 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24193 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24203 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24227 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24240 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24266 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24803 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24809 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24811 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24830 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24888 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24892 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24898 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24906 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24918 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25122 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25125 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25128 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25129 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25130 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25156 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25163 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25175 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25184 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25204 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25227 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25233 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25237 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25256 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25294 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25338 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25372 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25374 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25375 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25381 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25383 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25395 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25408 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25420 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25431 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25450 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25463 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25485 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25492 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25504 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25509 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25554 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25582 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25597 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25634 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25702 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25922 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25947 | 14 | — | 0380-user-definitions.js |
| noteNames | 25962 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25981 | 8 | — | 0380-user-definitions.js |
| noArgument | 25990 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25991 | 27 | — | 0380-user-definitions.js |
| renameDef | 26022 | 9 | — | 0380-user-definitions.js |
| defsNow | 26032 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26038 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26054 | 1 | — | 0380-user-definitions.js |
| openDefs | 26055 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26199 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26207 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26226 | 9 | — | 0390-exchange-rates.js |
| openRates | 26235 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26269 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26279 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26280 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26289 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26300 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26310 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26354 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26375 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26387 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26400 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26413 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26414 | 28 | — | 0400-history-search-selection.js |
| selKey | 26447 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26448 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26472 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26497 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26505 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26534 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26542 | 12 | — | 0400-history-search-selection.js |
| selMore | 26554 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26627 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26632 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26644 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26645 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26661 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26670 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26695 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26720 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26734 | 7 | — | 0410-memory-keys.js |
| showMemory | 26741 | 9 | — | 0410-memory-keys.js |
| memOp | 26756 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26773 | 3 | — | 0410-memory-keys.js |
| memAdd | 26776 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26835 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26840 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26857 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26867 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26873 | 5 | — | 0420-what-is-new.js |
| closeNews | 26880 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26881 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26932 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26955 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26956 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26959 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26970 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26972 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27001 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27011 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27016 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27025 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27075 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27077 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27093 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27102 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27111 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27129 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27151 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27169 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27178 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27195 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27198 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27204 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27213 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27223 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27234 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27258 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27279 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27280 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27294 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27300 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27306 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27321 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27425 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27432 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27460 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27466 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27475 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27482 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27489 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27491 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27497 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27502 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27507 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27508 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27509 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27518 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27523 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27534 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27541 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27565 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27568 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27585 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27616 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27623 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27626 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27629 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27633 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27644 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27663 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27882 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27900 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27902 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27910 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27913 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27922 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27929 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27936 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27964 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27965 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27969 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27981 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27995 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28057 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28090 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28178 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28191 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28224 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28288 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28290 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28328 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28335 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28337 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28338 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28340 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28340 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28342 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28344 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28347 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28351 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28351 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28353 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28354 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28355 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28357 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28359 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28372 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28376 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28377 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28381 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28440 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28450 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28460 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28558 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28632 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28681 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28755 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28795 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28801 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28859 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28866 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28868 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28888 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28889 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28890 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28892 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28895 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28896 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28942 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28957 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28961 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28967 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28973 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29019 | 1 | — | 0450-conversion.js |
| fuelFrom | 29020 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29023 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29042 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29044 | 5 | — | 0460-statistics-1.js |
| statNum | 29050 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29065 | 5 | — | 0460-statistics-1.js |
| statVal | 29074 | 4 | — | 0460-statistics-1.js |
| statPlain | 29086 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29097 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29109 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29121 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29134 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29141 | 4 | — | 0460-statistics-1.js |
| statMedian | 29151 | 1 | — | 0460-statistics-1.js |
| statSum | 29155 | 5 | — | 0460-statistics-1.js |
| statOne | 29161 | 17 | — | 0460-statistics-1.js |
| allSame | 29181 | 1 | — | 0460-statistics-1.js |
| statLine | 29184 | 17 | — | 0460-statistics-1.js |
| statR2 | 29203 | 10 | — | 0460-statistics-1.js |
| statModels | 29214 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29333 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29346 | 20 | — | 0460-statistics-1.js |
| slipKey | 29394 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29396 | 155 | — | 0460-statistics-1.js |
| importDecode | 29566 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29583 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29604 | 7 | — | 0460-statistics-1.js |
| importParse | 29612 | 33 | — | 0460-statistics-1.js |
| importFailText | 29645 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29656 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29671 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29746 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29770 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29776 | 2 | — | 0460-statistics-1.js |
| noteWord | 29780 | 1 | — | 0460-statistics-1.js |
| noteUses | 29782 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29796 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30470 | 9 | — | 0460-statistics-1.js |
| DISTS | 30480 | 7 | — | 0460-statistics-1.js |
| distCheck | 30489 | 7 | — | 0460-statistics-1.js |
| distPdf | 30497 | 14 | — | 0460-statistics-1.js |
| distMoments | 30532 | 7 | — | 0470-statistics-2.js |
| distRange | 30539 | 8 | — | 0470-statistics-2.js |
| distExpr | 30553 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30570 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30613 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30641 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30657 | 8 | — | 0470-statistics-2.js |
| tickNum | 30665 | 1 | — | 0470-statistics-2.js |
| binStep | 30669 | 10 | — | 0470-statistics-2.js |
| statPoly | 30680 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30701 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30703 | 1 | — | 0470-statistics-2.js |
| statsNow | 30709 | 1 | — | 0470-statistics-2.js |
| statsWith | 30716 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30728 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30751 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30765 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31503 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31890 | 1 | — | 0480-tools-1.js |
| toolMatches | 31891 | 6 | — | 0480-tools-1.js |
| toolTexts | 31902 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31915 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31924 | 4 | — | 0480-tools-1.js |
| toolMoment | 31933 | 1 | — | 0480-tools-1.js |
| toolCopy | 31934 | 1 | — | 0480-tools-1.js |
| toolKeep | 31935 | 1 | — | 0480-tools-1.js |
| toolMemo | 31937 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31938 | 1 | — | 0480-tools-1.js |
| itApi | 31939 | 8 | — | 0480-tools-1.js |
| loadCAD | 31948 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31954 | 4 | — | 0480-tools-1.js |
| cadApi | 31958 | 12 | — | 0480-tools-1.js |
| openCAD | 31970 | 4 | — | 0480-tools-1.js |
| pickCad | 31976 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32001 | 8 | — | 0480-tools-1.js |
| cadArrived | 32009 | 26 | — | 0480-tools-1.js |
| loadAR | 32036 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32039 | 4 | — | 0480-tools-1.js |
| arApi | 32045 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32052 | 3 | — | 0480-tools-1.js |
| loadTech | 32058 | 4 | — | 0480-tools-1.js |
| jsonOf | 32062 | 1 | — | 0480-tools-1.js |
| techApi | 32063 | 23 | — | 0480-tools-1.js |
| openTech | 32086 | 3 | — | 0480-tools-1.js |
| addToolLine | 32091 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32105 | 1 | — | 0480-tools-1.js |
| itKindOf | 32110 | 15 | — | 0480-tools-1.js |
| itWork | 32125 | 4 | — | 0480-tools-1.js |
| itPreview | 32130 | 8 | — | 0480-tools-1.js |
| itCommit | 32139 | 8 | — | 0480-tools-1.js |
| updateItBand | 32150 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32166 | 3 | — | 0480-tools-1.js |
| useTool | 32169 | 11 | — | 0480-tools-1.js |
| toolRow | 32180 | 5 | — | 0480-tools-1.js |
| openTools | 32185 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32251 | 2 | — | 0480-tools-1.js |
| PV | 32254 | 23 | — | 0480-tools-1.js |
| PHYS | 32279 | 144 | — | 0480-tools-1.js |
| sigDigits | 32424 | 8 | — | 0480-tools-1.js |
| sigRound | 32434 | 13 | — | 0480-tools-1.js |
| unitShow | 32448 | 1 | — | 0480-tools-1.js |
| supNum | 32449 | 1 | — | 0480-tools-1.js |
| unitDim | 32452 | 8 | — | 0480-tools-1.js |
| physValue | 32462 | 15 | — | 0480-tools-1.js |
| physParse | 32478 | 6 | — | 0480-tools-1.js |
| physSolve | 32485 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32526 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32727 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32728 | 1 | — | 0480-tools-1.js |
| prRng | 32731 | 5 | — | 0480-tools-1.js |
| prGcd | 32736 | 1 | — | 0480-tools-1.js |
| prQ | 32737 | 1 | — | 0480-tools-1.js |
| prQtext | 32738 | 1 | — | 0480-tools-1.js |
| prPoly | 32741 | 9 | — | 0480-tools-1.js |
| prMake | 32751 | 75 | — | 0480-tools-1.js |
| prSteps | 32827 | 1 | — | 0480-tools-1.js |
| prAsk | 32828 | 6 | — | 0480-tools-1.js |
| prAnswer | 32835 | 8 | — | 0480-tools-1.js |
| prParts | 32844 | 7 | — | 0480-tools-1.js |
| prJudge | 32852 | 23 | — | 0480-tools-1.js |
| prHint | 32876 | 11 | — | 0480-tools-1.js |
| prRedo | 32887 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32888 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32889 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32893 | 2 | — | 0480-tools-1.js |
| prIsIT | 32895 | 1 | — | 0480-tools-1.js |
| prSub | 32896 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32897 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32898 | 76 | — | 0480-tools-1.js |
| prAskIT | 32974 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33000 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33012 | 18 | — | 0480-tools-1.js |
| prHintIT | 33031 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33059 | 32 | — | 0480-tools-1.js |
| itGoName | 33207 | 6 | — | 0490-tools-2.js |
| itGo | 33213 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33218 | 23 | — | 0490-tools-2.js |
| openITIndex | 33241 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33255 | 13 | — | 0490-tools-2.js |
| prPrint | 33268 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33278 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33388 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33472 | 1 | — | 0490-tools-2.js |
| cardOf | 33481 | 1 | — | 0490-tools-2.js |
| levelName | 33482 | 1 | — | 0490-tools-2.js |
| openLearn | 33483 | 30 | — | 0490-tools-2.js |
| cardGraph | 33514 | 34 | — | 0490-tools-2.js |
| cardExample | 33552 | 18 | — | 0490-tools-2.js |
| cardSection | 33570 | 1 | — | 0490-tools-2.js |
| symLearned | 33587 | 1 | — | 0490-tools-2.js |
| symDictInto | 33588 | 26 | — | 0490-tools-2.js |
| symExample | 33618 | 7 | — | 0490-tools-2.js |
| symSlider | 33626 | 25 | — | 0490-tools-2.js |
| openSymCard | 33652 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33679 | 33 | — | 0490-tools-2.js |
| openCard | 33713 | 34 | — | 0490-tools-2.js |
| autoArgs | 33748 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33758 | 27 | — | 0490-tools-2.js |
| keyWhere | 33789 | 8 | — | 0490-tools-2.js |
| howShown | 33797 | 1 | — | 0490-tools-2.js |
| howGo | 33798 | 1 | — | 0490-tools-2.js |
| howRow | 33799 | 9 | — | 0490-tools-2.js |
| cardForLine | 33809 | 24 | — | 0490-tools-2.js |
| cardKeys | 33834 | 1 | — | 0490-tools-2.js |
| cardHow | 33839 | 7 | — | 0490-tools-2.js |
| lsE | 33847 | 1 | — | 0490-tools-2.js |
| lsS | 33848 | 1 | — | 0490-tools-2.js |
| ownText | 33850 | 1 | — | 0490-tools-2.js |
| lessonFill | 33861 | 10 | — | 0490-tools-2.js |
| prHow | 33873 | 1 | — | 0490-tools-2.js |
| unitSheet | 33876 | 10 | — | 0490-tools-2.js |
| newestLine | 33889 | 1 | — | 0490-tools-2.js |
| openToolId | 33890 | 1 | — | 0490-tools-2.js |
| open3dTry | 33891 | 7 | — | 0490-tools-2.js |
| needLine | 33898 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33899 | 36 | — | 0490-tools-2.js |
| openAppCard | 33935 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33954 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33959 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33967 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33979 | 8 | — | 0500-lists.js |
| openLists | 33987 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33997 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34064 | 2 | — | 0510-result-actions.js |
| copyActs | 34066 | 1 | — | 0510-result-actions.js |
| valueSheet | 34067 | 6 | — | 0510-result-actions.js |
| resultSheet | 34081 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34094 | 7 | — | 0510-result-actions.js |
| keepResult | 34108 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34281 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34486 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34523 | 11 | — | 0520-settings.js |
| fitBar | 34540 | 8 | — | 0520-settings.js |
| fitEntry | 34562 | 12 | — | 0520-settings.js |
| fieldInSight | 34575 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34585 | 10 | — | 0520-settings.js |
| precisionSheet | 34596 | 14 | — | 0520-settings.js |
| cycle | 34610 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34636 | 5 | — | 0530-about.js |
| shareApp | 34642 | 6 | — | 0530-about.js |
| sendFeedback | 34650 | 9 | — | 0530-about.js |
| openAbout | 34659 | 51 | — | 0530-about.js |
| loadLicenses | 34711 | 10 | — | 0530-about.js |
| openLicenses | 34721 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34751 | 1 | — | 0540-pro.js |
| proPrompt | 34757 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34794 | 5 | — | 0540-pro.js |
| openTerms | 34802 | 1 | — | 0540-pro.js |
| cautionLine | 34808 | 4 | — | 0540-pro.js |
| joinSentences | 34813 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34818 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34830 | 1 | — | 0540-pro.js |
| PRO_LINE | 34832 | 24 | — | 0540-pro.js |
| PRO_INFO | 34857 | 32 | — | 0540-pro.js |
| proFeatures | 34893 | 7 | — | 0540-pro.js |
| proIco | 34923 | 6 | — | 0540-pro.js |
| freeFeatures | 34930 | 6 | — | 0540-pro.js |
| openPro | 34936 | 7 | — | 0540-pro.js |
| proStrip | 34947 | 18 | — | 0540-pro.js |
| fillPro | 34965 | 78 | — | 0540-pro.js |
| buyPro | 35043 | 4 | — | 0540-pro.js |
| restorePro | 35047 | 5 | — | 0540-pro.js |
| proChanged | 35053 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35069 | 30 | — | 0550-export.js |
| plainNumber | 35104 | 4 | — | 0550-export.js |
| clearHistImport | 35116 | 4 | histImport | 0550-export.js |
| importHistory | 35120 | 6 | histImport | 0550-export.js |
| csvContext | 35141 | 6 | — | 0550-export.js |
| readContext | 35147 | 13 | — | 0550-export.js |
| mapSnapshot | 35160 | 1 | — | 0550-export.js |
| fitFormOk | 35165 | 1 | — | 0550-export.js |
| histArith | 35166 | 1 | — | 0550-export.js |
| histValueOk | 35167 | 1 | — | 0550-export.js |
| saysExact | 35170 | 1 | — | 0550-export.js |
| keptValueOk | 35171 | 1 | — | 0550-export.js |
| histDec | 35179 | 1 | — | 0550-export.js |
| histKindCell | 35187 | 1 | — | 0550-export.js |
| histValueCell | 35194 | 1 | — | 0550-export.js |
| histSolFits | 35197 | 9 | — | 0550-export.js |
| histValueFits | 35209 | 21 | — | 0550-export.js |
| histToolFromFile | 35234 | 15 | — | 0550-export.js |
| withZeros | 35251 | 1 | — | 0550-export.js |
| histKeyExpr | 35252 | 1 | — | 0550-export.js |
| histFromComma | 35254 | 7 | — | 0550-export.js |
| histFromFile | 35265 | 6 | — | 0550-export.js |
| histExprFromFile | 35274 | 4 | — | 0550-export.js |
| histMinute | 35280 | 1 | — | 0550-export.js |
| histFileSame | 35293 | 23 | — | 0550-export.js |
| histAnswerKey | 35319 | 6 | — | 0550-export.js |
| histSameLine | 35328 | 2 | — | 0550-export.js |
| renumberRead | 35334 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35349 | 6 | — | 0550-export.js |
| parseHistoryFile | 35356 | 91 | — | 0550-export.js |
| histCsvKey | 35472 | 1 | — | 0550-export.js |
| readHistoryFile | 35481 | 85 | histPinned | 0550-export.js |
| historyFileText | 35570 | 1 | — | 0550-export.js |
| exportHistory | 35573 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35604 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35609 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35617 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35627 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35633 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35642 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35660 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35690 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35713 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35720 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35755 | 7 | — | 0570-back-pause.js |
| resetKeys | 35766 | 5 | — | 0570-back-pause.js |
| resetSheet | 35771 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35796 | 12 | — | 0570-back-pause.js |
| undoReady | 35810 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35814 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35816 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35819 | 7 | — | 0570-back-pause.js |
| resetAll | 35826 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35856 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35865 | 23 | — | 0570-back-pause.js |
| defsOf | 35888 | 1 | — | 0570-back-pause.js |
| namesGone | 35890 | 10 | — | 0570-back-pause.js |
| putBackLater | 35903 | 7 | — | 0570-back-pause.js |
| lostSheet | 35912 | 10 | — | 0570-back-pause.js |
| resetUndo | 35922 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35983 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35992 | 4 | — | 0570-back-pause.js |
| plainObj | 35996 | 1 | — | 0570-back-pause.js |
| keptInner | 35998 | 1 | — | 0570-back-pause.js |
| nameOk | 36000 | 1 | — | 0570-back-pause.js |
| textOk | 36001 | 1 | — | 0570-back-pause.js |
| defVarOk | 36002 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36003 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36006 | 2 | — | 0570-back-pause.js |
| backupValue | 36009 | 57 | — | 0570-back-pause.js |
| backupCheck | 36069 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36118 | 4 | — | 0570-back-pause.js |
| utf8Size | 36143 | 10 | — | 0570-back-pause.js |
| megabytes | 36153 | 1 | — | 0570-back-pause.js |
| groupedInt | 36154 | 1 | — | 0570-back-pause.js |
| backupOver | 36156 | 35 | — | 0570-back-pause.js |
| backupData | 36192 | 24 | — | 0570-back-pause.js |
| backupExport | 36216 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36253 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36267 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36285 | 13 | — | 0570-back-pause.js |
| backupArrived | 36299 | 7 | — | 0570-back-pause.js |
| backupSheet | 36307 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36337 | 1 | — | 0570-back-pause.js |
| defineEach | 36339 | 12 | — | 0570-back-pause.js |
| backupApply | 36351 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36402 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36403 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36436 | 3 | — | 0580-boot.js |
| activeSkin | 36439 | 1 | — | 0580-boot.js |
| skinFace | 36441 | 6 | — | 0580-boot.js |
| openSettingAt | 36448 | 8 | — | 0580-boot.js |
| openThemes | 36457 | 5 | — | 0580-boot.js |
| closeSkinTip | 36467 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36468 | 21 | skinTip | 0580-boot.js |
| tellBars | 36492 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36502 | 7 | — | 0580-boot.js |
| addKeyHint | 36510 | 4 | — | 0580-boot.js |
| syncKeyHints | 36514 | 6 | — | 0580-boot.js |
| fitKeyHints | 36522 | 13 | — | 0580-boot.js |
| applyTheme | 36536 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36567 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36591 | 20 | — | 0580-boot.js |
| chooseLanguage | 36614 | 5 | — | 0580-boot.js |
| langAutoLabel | 36620 | 5 | — | 0580-boot.js |
| langAutoNote | 36625 | 1 | — | 0580-boot.js |
| setLanguage | 36626 | 25 | — | 0580-boot.js |
| boot | 36675 | 28 | — | 0580-boot.js |
| startupMark | 36708 | 8 | — | 0580-boot.js |
| startEngine | 36716 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
