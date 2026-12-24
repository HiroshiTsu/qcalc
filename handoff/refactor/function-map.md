# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,659、ページの関数の一番上の関数 1,622、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22765 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30651 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29682 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24152 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5038 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22509 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25588 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27549 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13388 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34167 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16319 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24804 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21595 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32412 | 193 | tools | 0480-tools-1.js |
| openWhole | 8775 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18913 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31389 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20588 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19679 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16542 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21387 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29282 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11126 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32165 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17105 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25941 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16064 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4514 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15816 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14091 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11289 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1725 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2717 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27783 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10505 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1732 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2222 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2458 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26111 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7904 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2682 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26239 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29555 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1729 | 47 | 2 | keepLine, releaseKept |
| histSel | 1707 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1734 | 7 | 2 | liveCell, liveCellOff |
| page | 2016 | 7 | 2 | setPage, settingsChanged |
| sugData | 12209 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1709 | 5 | 2 | memAdd, memOp |
| backupTip | 36287 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1707 | 4 | 2 | closeNews, showNews |
| fromBand | 1735 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5004 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5004 | 3 | 2 | commit, commitWork |
| skinTip | 36352 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1707 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1734 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1805 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1733 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5004 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11666 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12209 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34999 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26987 | 4 | 1 | digitsMark |
| histReveal | 1738 | 3 | 1 | revealHistLine |
| pinch | 1865 | 3 | 1 | bindPinch |
| engineName | 34512 | 3 | 1 | startEngine |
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
| rowValue | 7389 | 8 | — | 0120-giac-3.js |
| insertText | 7400 | 1 | — | 0120-giac-3.js |
| wrapValue | 7401 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7404 | 7 | — | 0120-giac-3.js |
| roundHowText | 7412 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7418 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7424 | 1 | — | 0120-giac-3.js |
| sureZeros | 7429 | 5 | — | 0120-giac-3.js |
| farFrom | 7435 | 8 | — | 0120-giac-3.js |
| halfUlp | 7444 | 1 | — | 0120-giac-3.js |
| keptValue | 7452 | 7 | — | 0120-giac-3.js |
| applyUnc | 7461 | 1 | — | 0120-giac-3.js |
| settlePM | 7466 | 1 | — | 0120-giac-3.js |
| settleUnc | 7471 | 22 | — | 0120-giac-3.js |
| pmRight | 7510 | 1 | — | 0120-giac-3.js |
| lossKind | 7511 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7526 | 1 | — | 0120-giac-3.js |
| lossFound | 7529 | 18 | — | 0120-giac-3.js |
| settleLoss | 7549 | 34 | — | 0120-giac-3.js |
| lossPreview | 7585 | 6 | — | 0120-giac-3.js |
| decParts | 7593 | 1 | — | 0120-giac-3.js |
| sigDigits | 7595 | 1 | — | 0120-giac-3.js |
| roundSig | 7597 | 1 | — | 0120-giac-3.js |
| decAgree | 7599 | 1 | — | 0120-giac-3.js |
| curPrecision | 7601 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7605 | 1 | — | 0120-giac-3.js |
| ansBack | 7621 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7639 | 1 | — | 0120-giac-3.js |
| bigGet | 7645 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7648 | 1 | — | 0120-giac-3.js |
| bigTried | 7649 | 1 | — | 0120-giac-3.js |
| hpGet | 7650 | 1 | — | 0120-giac-3.js |
| selUnc | 7654 | 5 | — | 0120-giac-3.js |
| lineUsable | 7660 | 1 | — | 0120-giac-3.js |
| refApprox | 7662 | 6 | — | 0120-giac-3.js |
| refineRefs | 7672 | 36 | — | 0120-giac-3.js |
| askExact | 7714 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7722 | 10 | — | 0120-giac-3.js |
| knowSure | 7734 | 26 | — | 0120-giac-3.js |
| sureRefs | 7761 | 1 | — | 0120-giac-3.js |
| lineAgain | 7767 | 1 | — | 0120-giac-3.js |
| ungrouped | 7768 | 1 | — | 0120-giac-3.js |
| bigExact | 7769 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7810 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7822 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7828 | 4 | — | 0120-giac-3.js |
| insertResult | 7833 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7871 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7880 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7882 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7888 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7889 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7897 | 1 | — | 0120-giac-3.js |
| renderHistory | 7905 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7944 | 4 | — | 0120-giac-3.js |
| drawOlder | 7948 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7963 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7967 | 12 | — | 0120-giac-3.js |
| historyItem | 7980 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8043 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8069 | 16 | — | 0120-giac-3.js |
| oneItems | 8091 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8092 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8093 | 11 | — | 0120-giac-3.js |
| oneLines | 8104 | 14 | — | 0120-giac-3.js |
| edgeFade | 8120 | 6 | — | 0120-giac-3.js |
| fadeSel | 8130 | 1 | — | 0120-giac-3.js |
| fadesIn | 8131 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8144 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8153 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8179 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8230 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8231 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8239 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8273 | 93 | — | 0120-giac-3.js |
| functionOfX | 8369 | 8 | — | 0120-giac-3.js |
| outerParens | 8378 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8397 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8456 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8466 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8476 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8489 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8493 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8505 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8507 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8520 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8523 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8543 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8549 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8550 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8557 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8587 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8588 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8592 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8610 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8728 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8775 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8961 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9023 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9055 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9076 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10190 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10204 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10207 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10213 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10214 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10231 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10235 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10236 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10248 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10258 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10320 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10360 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10489 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10531 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10538 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10539 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10551 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10552 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10553 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10554 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10560 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10586 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10594 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10660 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10702 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10711 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10720 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10729 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10739 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10753 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10769 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10774 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10786 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10787 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10789 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10792 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10798 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10811 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10812 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10814 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10821 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10839 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10850 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10855 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10869 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10885 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10899 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10900 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10949 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10951 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10994 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11012 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11020 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11041 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11042 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11055 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11071 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11105 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11121 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11126 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11281 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11290 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11308 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11317 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11338 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11344 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11365 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11371 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11381 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11396 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11428 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11433 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11472 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11501 | 17 | — | 0150-a-line-of-the.js |
| panel | 11520 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11565 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11638 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11646 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11667 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11672 | 14 | — | 0160-examples.js |
| runStarter | 11686 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11696 | 1 | — | 0160-examples.js |
| useExample | 11838 | 5 | — | 0160-examples.js |
| openExamples | 11843 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11877 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11912 | 7 | — | 0170-catalogs.js |
| catName | 11956 | 1 | — | 0170-catalogs.js |
| openCatalog | 12075 | 73 | — | 0170-catalogs.js |
| catalogRow | 12148 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12182 | 11 | — | 0170-catalogs.js |
| useItem | 12193 | 5 | — | 0170-catalogs.js |
| unitText | 12235 | 5 | — | 0170-catalogs.js |
| loadSugData | 12240 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12247 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12275 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12291 | 15 | — | 0170-catalogs.js |
| unitsIn | 12308 | 14 | — | 0170-catalogs.js |
| unitNote | 12322 | 1 | — | 0170-catalogs.js |
| conversionChips | 12357 | 13 | — | 0170-catalogs.js |
| nameChips | 12372 | 40 | — | 0170-catalogs.js |
| unitCategory | 12413 | 4 | — | 0170-catalogs.js |
| showSuggest | 12417 | 11 | — | 0170-catalogs.js |
| applySuggest | 12429 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12450 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12492 | 62 | — | 0170-catalogs.js |
| argContext | 12559 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12577 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12613 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12641 | 1 | — | 0180-plot.js |
| topParts | 12643 | 12 | — | 0180-plot.js |
| topEquals | 12656 | 9 | — | 0180-plot.js |
| polarText | 12666 | 1 | — | 0180-plot.js |
| lineItems | 12668 | 28 | — | 0180-plot.js |
| equal2dKey | 12700 | 1 | — | 0180-plot.js |
| equal2dFor | 12701 | 9 | — | 0180-plot.js |
| plotItems | 12710 | 7 | — | 0180-plot.js |
| itemDefines | 12720 | 1 | — | 0180-plot.js |
| boxKind | 12735 | 1 | — | 0180-plot.js |
| tRange | 12737 | 1 | — | 0180-plot.js |
| sampleCurve | 12739 | 27 | — | 0180-plot.js |
| marchCells | 12768 | 48 | — | 0180-plot.js |
| gridAxis | 12816 | 1 | — | 0180-plot.js |
| computeImplicit | 12818 | 50 | — | 0180-plot.js |
| implicitWindow | 12869 | 8 | — | 0180-plot.js |
| shownExpr | 12880 | 1 | — | 0180-plot.js |
| setItems | 12881 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12921 | 1 | — | 0190-sliders.js |
| sliderLetters | 12923 | 10 | — | 0190-sliders.js |
| withSliders | 12934 | 8 | — | 0190-sliders.js |
| sliderOf | 12945 | 9 | — | 0190-sliders.js |
| sliderSet | 12954 | 5 | — | 0190-sliders.js |
| sliderValues | 12959 | 5 | — | 0190-sliders.js |
| sliderShown | 12964 | 1 | — | 0190-sliders.js |
| sliderBox | 12967 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13095 | 22 | — | 0190-sliders.js |
| sliderGif | 13119 | 39 | — | 0190-sliders.js |
| frameWithBand | 13159 | 12 | — | 0190-sliders.js |
| closedCurve | 13173 | 6 | — | 0190-sliders.js |
| selfCrossings | 13185 | 35 | — | 0190-sliders.js |
| crossesItself | 13220 | 38 | — | 0190-sliders.js |
| overlapShare | 13261 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13297 | 1 | — | 0190-sliders.js |
| curveValue | 13298 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13314 | 23 | — | 0190-sliders.js |
| computeCurves | 13337 | 12 | — | 0190-sliders.js |
| curvesBox | 13350 | 8 | — | 0190-sliders.js |
| drawCurves | 13358 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13378 | 10 | — | 0190-sliders.js |
| openPlot | 13388 | 207 | — | 0190-sliders.js |
| openPlotWith | 13603 | 30 | — | 0190-sliders.js |
| askEngine | 13638 | 4 | — | 0190-sliders.js |
| askNumber | 13647 | 4 | — | 0190-sliders.js |
| askText | 13653 | 1 | — | 0190-sliders.js |
| withoutC | 13657 | 8 | — | 0190-sliders.js |
| applyPending | 13666 | 45 | — | 0190-sliders.js |
| compute | 13711 | 98 | — | 0190-sliders.js |
| autoView | 13809 | 50 | — | 0190-sliders.js |
| ctlRoom | 13860 | 4 | — | 0190-sliders.js |
| withoutRoom | 13865 | 5 | — | 0190-sliders.js |
| gifRoom | 13871 | 5 | — | 0190-sliders.js |
| niceStep | 13876 | 6 | — | 0190-sliders.js |
| engineNum | 13884 | 3 | — | 0190-sliders.js |
| fmt | 13888 | 7 | — | 0190-sliders.js |
| gridValues | 13897 | 8 | — | 0190-sliders.js |
| viewOk | 13906 | 4 | — | 0190-sliders.js |
| draw | 13910 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14021 | 27 | — | 0190-sliders.js |
| shortValue | 14050 | 10 | — | 0190-sliders.js |
| zoom | 14060 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14091 | 134 | — | 0190-sliders.js |
| showPoint | 14225 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14251 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14299 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14300 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14305 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14321 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14325 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14326 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14341 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14370 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14380 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14401 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14453 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14457 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14458 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14464 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14475 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14486 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14496 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14522 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14538 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14559 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14566 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14573 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14592 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14610 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14612 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14625 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14652 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14654 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14659 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14672 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14680 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14682 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14702 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14725 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14731 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14738 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14757 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14788 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14800 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14813 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14815 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14820 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14826 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14827 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14829 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14830 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14837 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14848 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14876 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14944 | 62 | — | 0230-area.js |
| syncAreaBox | 15007 | 8 | — | 0230-area.js |
| setAreaOpen | 15017 | 11 | — | 0230-area.js |
| revToggled | 15030 | 11 | — | 0230-area.js |
| revFailed | 15049 | 6 | — | 0230-area.js |
| revLit | 15055 | 1 | — | 0230-area.js |
| revTo3d | 15056 | 25 | — | 0230-area.js |
| revHint | 15083 | 13 | — | 0230-area.js |
| revReady | 15098 | 7 | — | 0230-area.js |
| buildShapes | 15109 | 27 | — | 0230-area.js |
| buildShapes2d | 15136 | 1 | — | 0230-area.js |
| drawShape2d | 15139 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15151 | 23 | — | 0230-area.js |
| areaG | 15174 | 1 | — | 0230-area.js |
| areaTyped | 15178 | 1 | — | 0230-area.js |
| areaPairChanged | 15179 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15251 | 16 | — | 0230-area.js |
| findCrossings | 15271 | 35 | — | 0230-area.js |
| crossingsOver | 15309 | 12 | — | 0230-area.js |
| niceNumber | 15323 | 14 | — | 0230-area.js |
| short | 15337 | 1 | — | 0230-area.js |
| numberPart | 15339 | 4 | — | 0230-area.js |
| splitRoots | 15344 | 8 | — | 0230-area.js |
| computeArea | 15355 | 11 | — | 0230-area.js |
| areaNotDrawn | 15367 | 10 | — | 0230-area.js |
| areaKey | 15378 | 4 | — | 0230-area.js |
| showAreaMode | 15382 | 7 | — | 0230-area.js |
| setAreaMode | 15389 | 11 | — | 0230-area.js |
| revealArea | 15401 | 9 | — | 0230-area.js |
| computeAreaOnly | 15411 | 75 | — | 0230-area.js |
| seriesY | 15488 | 11 | — | 0230-area.js |
| drawArea | 15499 | 88 | — | 0230-area.js |
| fmtK | 15588 | 5 | — | 0230-area.js |
| revState | 15594 | 4 | — | 0230-area.js |
| revUndoable | 15598 | 12 | — | 0230-area.js |
| revRestore | 15610 | 7 | — | 0230-area.js |
| revOpen | 15618 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15637 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15638 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15640 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15645 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15657 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15660 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15675 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15709 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15716 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15724 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15745 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15755 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15759 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15814 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15816 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15954 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15981 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16064 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16208 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16240 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16253 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16269 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16270 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16272 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16284 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16297 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16304 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16308 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16319 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16525 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16542 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16707 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16725 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16728 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16752 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16772 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16779 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16804 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16817 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16883 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16996 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17031 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17044 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17074 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17096 | 1 | — | 0260-volume.js |
| shapeTo3d | 17098 | 7 | — | 0260-volume.js |
| buildVolume3d | 17105 | 143 | — | 0260-volume.js |
| volumeAuto | 17250 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17262 | 6 | — | 0260-volume.js |
| drawSphere | 17270 | 26 | — | 0260-volume.js |
| clearVolume | 17297 | 8 | — | 0260-volume.js |
| setVolumeShade | 17307 | 15 | — | 0260-volume.js |
| solidNow | 17330 | 7 | — | 0260-volume.js |
| showSolidValues | 17337 | 17 | — | 0260-volume.js |
| solidRefresh | 17355 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17360 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17367 | 30 | — | 0260-volume.js |
| volumeSetup | 17398 | 10 | — | 0260-volume.js |
| realRegion | 17418 | 10 | — | 0260-volume.js |
| findRealRegion | 17428 | 58 | — | 0260-volume.js |
| signChanges | 17487 | 9 | — | 0260-volume.js |
| polar | 17496 | 1 | — | 0260-volume.js |
| regionExpr | 17499 | 6 | — | 0260-volume.js |
| regionNumeric | 17507 | 10 | — | 0260-volume.js |
| regionDigits | 17518 | 1 | — | 0260-volume.js |
| regionExact | 17524 | 1 | — | 0260-volume.js |
| regionIntegral | 17527 | 9 | — | 0260-volume.js |
| aboutValue | 17537 | 1 | — | 0260-volume.js |
| computeVolume | 17540 | 32 | — | 0260-volume.js |
| encOffer | 17575 | 9 | — | 0260-volume.js |
| computeSurface | 17586 | 64 | — | 0260-volume.js |
| encD | 17673 | 1 | — | 0260-volume.js |
| encGrid | 17675 | 5 | — | 0260-volume.js |
| encParts | 17681 | 22 | — | 0260-volume.js |
| encEdge | 17705 | 14 | — | 0260-volume.js |
| nearSimples | 17720 | 12 | — | 0260-volume.js |
| nearSimple | 17732 | 1 | — | 0260-volume.js |
| shiftSq | 17734 | 1 | — | 0260-volume.js |
| encValues | 17736 | 1 | — | 0260-volume.js |
| encRound | 17738 | 39 | — | 0260-volume.js |
| encRect | 17779 | 33 | — | 0260-volume.js |
| encSum | 17814 | 28 | — | 0260-volume.js |
| encNumeric | 17844 | 6 | — | 0260-volume.js |
| encText | 17851 | 12 | — | 0260-volume.js |
| encExpr | 17865 | 13 | — | 0260-volume.js |
| encIntegral | 17880 | 20 | — | 0260-volume.js |
| encRegion | 17903 | 34 | — | 0260-volume.js |
| computeEnclosed | 17938 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18028 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18029 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18042 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18054 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18075 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18077 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18177 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18250 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18267 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18267 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18269 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18276 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18291 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18299 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18305 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18339 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18349 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18361 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18445 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18451 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18460 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18532 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18534 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18543 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18568 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18599 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18665 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18685 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18698 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18709 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18710 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18716 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18766 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18767 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18773 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18797 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18806 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18837 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18844 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18847 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18854 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18872 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18876 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18900 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18907 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18912 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18913 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19097 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19110 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19160 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19168 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19184 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19218 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19236 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19237 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19244 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19250 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19262 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19267 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19282 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19301 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19322 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19372 | 10 | — | 0290-3d-plot-1.js |
| labText | 19383 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19386 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19387 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19398 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19413 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19418 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19437 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19452 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19481 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19483 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19485 | 1 | — | 0290-3d-plot-1.js |
| digits | 19487 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19497 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19501 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19508 | 29 | — | 0290-3d-plot-1.js |
| digText | 19538 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19547 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19549 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19551 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19555 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19567 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19647 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19656 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19672 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19679 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19852 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19879 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19908 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19929 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19941 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19954 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19967 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20025 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20028 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20057 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20135 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20166 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20207 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20252 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20259 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20265 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20274 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20279 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20285 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20286 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20287 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20291 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20292 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20293 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20301 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20353 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20377 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20434 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20464 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20495 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20519 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20526 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20581 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20588 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20799 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20818 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20861 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20864 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20865 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20867 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20871 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20877 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20992 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21041 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21061 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21196 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21209 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21266 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21387 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21552 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21595 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21795 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21816 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21818 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21829 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21848 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21879 | 1 | — | 0310-3d-plot-3.js |
| pp | 21881 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21884 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21891 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21901 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21908 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21946 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21986 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21994 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22001 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22031 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22033 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22040 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22057 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22071 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22146 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22261 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22331 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22360 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22413 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22438 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22497 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22509 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22761 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22765 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23548 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23561 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23582 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23613 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23833 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23834 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23836 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23845 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23846 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23848 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23852 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23858 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23869 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23870 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23883 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23916 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23930 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23950 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23973 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23997 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24018 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24033 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24053 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24079 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24089 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24113 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24126 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24152 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24689 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24695 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24697 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24716 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24774 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24778 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24784 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24792 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24804 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25008 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25011 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25014 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25015 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25016 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25042 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25049 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25061 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25070 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25090 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25113 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25119 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25123 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25142 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25180 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25224 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25258 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25260 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25261 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25267 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25269 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25281 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25294 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25306 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25317 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25336 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25349 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25371 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25378 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25390 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25395 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25440 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25468 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25483 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25520 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25588 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25808 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25833 | 14 | — | 0380-user-definitions.js |
| noteNames | 25848 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25867 | 8 | — | 0380-user-definitions.js |
| noArgument | 25876 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25877 | 27 | — | 0380-user-definitions.js |
| renameDef | 25908 | 9 | — | 0380-user-definitions.js |
| defsNow | 25918 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25924 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25940 | 1 | — | 0380-user-definitions.js |
| openDefs | 25941 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26085 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26093 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26112 | 9 | — | 0390-exchange-rates.js |
| openRates | 26121 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26155 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26165 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26166 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26175 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26186 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26196 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26240 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26261 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26273 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26286 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26299 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26300 | 28 | — | 0400-history-search-selection.js |
| selKey | 26333 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26334 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26358 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26383 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26391 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26420 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26428 | 12 | — | 0400-history-search-selection.js |
| selMore | 26440 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26513 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26518 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26530 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26531 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26547 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26556 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26581 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26606 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26620 | 7 | — | 0410-memory-keys.js |
| showMemory | 26627 | 9 | — | 0410-memory-keys.js |
| memOp | 26642 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26659 | 3 | — | 0410-memory-keys.js |
| memAdd | 26662 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26721 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26726 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26743 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26753 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26759 | 5 | — | 0420-what-is-new.js |
| closeNews | 26766 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26767 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26818 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26841 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26842 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26845 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26856 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26858 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26887 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26897 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26902 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26911 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26961 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26963 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26979 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26988 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26997 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27015 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27037 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27055 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27064 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27081 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27084 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27090 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27099 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27109 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27120 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27144 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27165 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27166 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27180 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27186 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27192 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27207 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27311 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27318 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27346 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27352 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27361 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27368 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27375 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27377 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27383 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27388 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27393 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27394 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27395 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27404 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27409 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27420 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27427 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27451 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27454 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27471 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27502 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27509 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27512 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27515 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27519 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27530 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27549 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27768 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27786 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27788 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27796 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27799 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27808 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27815 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27822 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27850 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27851 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27855 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27867 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27881 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27943 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27976 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28064 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28077 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28110 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28174 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28176 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28214 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28245 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28267 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28326 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28336 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28346 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28444 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28518 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28567 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28641 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28681 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28687 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28745 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28752 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28754 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28774 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28775 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28776 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28778 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28781 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28782 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28828 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28843 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28847 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28853 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28859 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28905 | 1 | — | 0450-conversion.js |
| fuelFrom | 28906 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28909 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28928 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28930 | 5 | — | 0460-statistics-1.js |
| statNum | 28936 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28951 | 5 | — | 0460-statistics-1.js |
| statVal | 28960 | 4 | — | 0460-statistics-1.js |
| statPlain | 28972 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28983 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28995 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29007 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29020 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29027 | 4 | — | 0460-statistics-1.js |
| statMedian | 29037 | 1 | — | 0460-statistics-1.js |
| statSum | 29041 | 5 | — | 0460-statistics-1.js |
| statOne | 29047 | 17 | — | 0460-statistics-1.js |
| allSame | 29067 | 1 | — | 0460-statistics-1.js |
| statLine | 29070 | 17 | — | 0460-statistics-1.js |
| statR2 | 29089 | 10 | — | 0460-statistics-1.js |
| statModels | 29100 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29219 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29232 | 20 | — | 0460-statistics-1.js |
| slipKey | 29280 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29282 | 155 | — | 0460-statistics-1.js |
| importDecode | 29452 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29469 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29490 | 7 | — | 0460-statistics-1.js |
| importParse | 29498 | 33 | — | 0460-statistics-1.js |
| importFailText | 29531 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29542 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29557 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29632 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29656 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29662 | 2 | — | 0460-statistics-1.js |
| noteWord | 29666 | 1 | — | 0460-statistics-1.js |
| noteUses | 29668 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29682 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30356 | 9 | — | 0460-statistics-1.js |
| DISTS | 30366 | 7 | — | 0460-statistics-1.js |
| distCheck | 30375 | 7 | — | 0460-statistics-1.js |
| distPdf | 30383 | 14 | — | 0460-statistics-1.js |
| distMoments | 30418 | 7 | — | 0470-statistics-2.js |
| distRange | 30425 | 8 | — | 0470-statistics-2.js |
| distExpr | 30439 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30456 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30499 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30527 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30543 | 8 | — | 0470-statistics-2.js |
| tickNum | 30551 | 1 | — | 0470-statistics-2.js |
| binStep | 30555 | 10 | — | 0470-statistics-2.js |
| statPoly | 30566 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30587 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30589 | 1 | — | 0470-statistics-2.js |
| statsNow | 30595 | 1 | — | 0470-statistics-2.js |
| statsWith | 30602 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30614 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30637 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30651 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31389 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31776 | 1 | — | 0480-tools-1.js |
| toolMatches | 31777 | 6 | — | 0480-tools-1.js |
| toolTexts | 31788 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31801 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31810 | 4 | — | 0480-tools-1.js |
| toolMoment | 31819 | 1 | — | 0480-tools-1.js |
| toolCopy | 31820 | 1 | — | 0480-tools-1.js |
| toolKeep | 31821 | 1 | — | 0480-tools-1.js |
| toolMemo | 31823 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31824 | 1 | — | 0480-tools-1.js |
| itApi | 31825 | 8 | — | 0480-tools-1.js |
| loadCAD | 31834 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31840 | 4 | — | 0480-tools-1.js |
| cadApi | 31844 | 12 | — | 0480-tools-1.js |
| openCAD | 31856 | 4 | — | 0480-tools-1.js |
| pickCad | 31862 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31887 | 8 | — | 0480-tools-1.js |
| cadArrived | 31895 | 26 | — | 0480-tools-1.js |
| loadAR | 31922 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31925 | 4 | — | 0480-tools-1.js |
| arApi | 31931 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31938 | 3 | — | 0480-tools-1.js |
| loadTech | 31944 | 4 | — | 0480-tools-1.js |
| jsonOf | 31948 | 1 | — | 0480-tools-1.js |
| techApi | 31949 | 23 | — | 0480-tools-1.js |
| openTech | 31972 | 3 | — | 0480-tools-1.js |
| addToolLine | 31977 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31991 | 1 | — | 0480-tools-1.js |
| itKindOf | 31996 | 15 | — | 0480-tools-1.js |
| itWork | 32011 | 4 | — | 0480-tools-1.js |
| itPreview | 32016 | 8 | — | 0480-tools-1.js |
| itCommit | 32025 | 8 | — | 0480-tools-1.js |
| updateItBand | 32036 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32052 | 3 | — | 0480-tools-1.js |
| useTool | 32055 | 11 | — | 0480-tools-1.js |
| toolRow | 32066 | 5 | — | 0480-tools-1.js |
| openTools | 32071 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32137 | 2 | — | 0480-tools-1.js |
| PV | 32140 | 23 | — | 0480-tools-1.js |
| PHYS | 32165 | 144 | — | 0480-tools-1.js |
| sigDigits | 32310 | 8 | — | 0480-tools-1.js |
| sigRound | 32320 | 13 | — | 0480-tools-1.js |
| unitShow | 32334 | 1 | — | 0480-tools-1.js |
| supNum | 32335 | 1 | — | 0480-tools-1.js |
| unitDim | 32338 | 8 | — | 0480-tools-1.js |
| physValue | 32348 | 15 | — | 0480-tools-1.js |
| physParse | 32364 | 6 | — | 0480-tools-1.js |
| physSolve | 32371 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32412 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32613 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32614 | 1 | — | 0480-tools-1.js |
| prRng | 32617 | 5 | — | 0480-tools-1.js |
| prGcd | 32622 | 1 | — | 0480-tools-1.js |
| prQ | 32623 | 1 | — | 0480-tools-1.js |
| prQtext | 32624 | 1 | — | 0480-tools-1.js |
| prPoly | 32627 | 9 | — | 0480-tools-1.js |
| prMake | 32637 | 75 | — | 0480-tools-1.js |
| prSteps | 32713 | 1 | — | 0480-tools-1.js |
| prAsk | 32714 | 6 | — | 0480-tools-1.js |
| prAnswer | 32721 | 8 | — | 0480-tools-1.js |
| prParts | 32730 | 7 | — | 0480-tools-1.js |
| prJudge | 32738 | 23 | — | 0480-tools-1.js |
| prHint | 32762 | 11 | — | 0480-tools-1.js |
| prRedo | 32773 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32774 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32775 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32779 | 2 | — | 0480-tools-1.js |
| prIsIT | 32781 | 1 | — | 0480-tools-1.js |
| prSub | 32782 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32783 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32784 | 76 | — | 0480-tools-1.js |
| prAskIT | 32860 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32886 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32898 | 18 | — | 0480-tools-1.js |
| prHintIT | 32917 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32945 | 32 | — | 0480-tools-1.js |
| itGoName | 33093 | 6 | — | 0490-tools-2.js |
| itGo | 33099 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33104 | 23 | — | 0490-tools-2.js |
| openITIndex | 33127 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33141 | 13 | — | 0490-tools-2.js |
| prPrint | 33154 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33164 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33274 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33358 | 1 | — | 0490-tools-2.js |
| cardOf | 33367 | 1 | — | 0490-tools-2.js |
| levelName | 33368 | 1 | — | 0490-tools-2.js |
| openLearn | 33369 | 30 | — | 0490-tools-2.js |
| cardGraph | 33400 | 34 | — | 0490-tools-2.js |
| cardExample | 33438 | 18 | — | 0490-tools-2.js |
| cardSection | 33456 | 1 | — | 0490-tools-2.js |
| symLearned | 33473 | 1 | — | 0490-tools-2.js |
| symDictInto | 33474 | 26 | — | 0490-tools-2.js |
| symExample | 33504 | 7 | — | 0490-tools-2.js |
| symSlider | 33512 | 25 | — | 0490-tools-2.js |
| openSymCard | 33538 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33565 | 33 | — | 0490-tools-2.js |
| openCard | 33599 | 34 | — | 0490-tools-2.js |
| autoArgs | 33634 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33644 | 27 | — | 0490-tools-2.js |
| keyWhere | 33675 | 8 | — | 0490-tools-2.js |
| howShown | 33683 | 1 | — | 0490-tools-2.js |
| howGo | 33684 | 1 | — | 0490-tools-2.js |
| howRow | 33685 | 9 | — | 0490-tools-2.js |
| cardForLine | 33695 | 24 | — | 0490-tools-2.js |
| cardKeys | 33720 | 1 | — | 0490-tools-2.js |
| cardHow | 33725 | 7 | — | 0490-tools-2.js |
| lsE | 33733 | 1 | — | 0490-tools-2.js |
| lsS | 33734 | 1 | — | 0490-tools-2.js |
| ownText | 33736 | 1 | — | 0490-tools-2.js |
| lessonFill | 33747 | 10 | — | 0490-tools-2.js |
| prHow | 33759 | 1 | — | 0490-tools-2.js |
| unitSheet | 33762 | 10 | — | 0490-tools-2.js |
| newestLine | 33775 | 1 | — | 0490-tools-2.js |
| openToolId | 33776 | 1 | — | 0490-tools-2.js |
| open3dTry | 33777 | 7 | — | 0490-tools-2.js |
| needLine | 33784 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33785 | 36 | — | 0490-tools-2.js |
| openAppCard | 33821 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33840 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33845 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33853 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33865 | 8 | — | 0500-lists.js |
| openLists | 33873 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33883 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33950 | 2 | — | 0510-result-actions.js |
| copyActs | 33952 | 1 | — | 0510-result-actions.js |
| valueSheet | 33953 | 6 | — | 0510-result-actions.js |
| resultSheet | 33967 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33980 | 7 | — | 0510-result-actions.js |
| keepResult | 33994 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34167 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34372 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34409 | 11 | — | 0520-settings.js |
| fitBar | 34426 | 8 | — | 0520-settings.js |
| fitEntry | 34448 | 12 | — | 0520-settings.js |
| fieldInSight | 34461 | 6 | — | 0520-settings.js |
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
| histArith | 35052 | 1 | — | 0550-export.js |
| histValueOk | 35053 | 1 | — | 0550-export.js |
| saysExact | 35056 | 1 | — | 0550-export.js |
| keptValueOk | 35057 | 1 | — | 0550-export.js |
| histDec | 35065 | 1 | — | 0550-export.js |
| histKindCell | 35073 | 1 | — | 0550-export.js |
| histValueCell | 35080 | 1 | — | 0550-export.js |
| histSolFits | 35083 | 9 | — | 0550-export.js |
| histValueFits | 35095 | 21 | — | 0550-export.js |
| histToolFromFile | 35120 | 15 | — | 0550-export.js |
| withZeros | 35137 | 1 | — | 0550-export.js |
| histKeyExpr | 35138 | 1 | — | 0550-export.js |
| histFromComma | 35140 | 7 | — | 0550-export.js |
| histFromFile | 35151 | 6 | — | 0550-export.js |
| histExprFromFile | 35160 | 4 | — | 0550-export.js |
| histMinute | 35166 | 1 | — | 0550-export.js |
| histFileSame | 35179 | 23 | — | 0550-export.js |
| histAnswerKey | 35205 | 6 | — | 0550-export.js |
| histSameLine | 35214 | 2 | — | 0550-export.js |
| renumberRead | 35220 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35235 | 6 | — | 0550-export.js |
| parseHistoryFile | 35242 | 91 | — | 0550-export.js |
| histCsvKey | 35358 | 1 | — | 0550-export.js |
| readHistoryFile | 35367 | 85 | histPinned | 0550-export.js |
| historyFileText | 35456 | 1 | — | 0550-export.js |
| exportHistory | 35459 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35490 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35495 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35503 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35513 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35519 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35528 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35546 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35576 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35599 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35606 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35641 | 7 | — | 0570-back-pause.js |
| resetKeys | 35652 | 5 | — | 0570-back-pause.js |
| resetSheet | 35657 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35682 | 12 | — | 0570-back-pause.js |
| undoReady | 35696 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35700 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35702 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35705 | 7 | — | 0570-back-pause.js |
| resetAll | 35712 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35742 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35751 | 23 | — | 0570-back-pause.js |
| defsOf | 35774 | 1 | — | 0570-back-pause.js |
| namesGone | 35776 | 10 | — | 0570-back-pause.js |
| putBackLater | 35789 | 7 | — | 0570-back-pause.js |
| lostSheet | 35798 | 10 | — | 0570-back-pause.js |
| resetUndo | 35808 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35869 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35878 | 4 | — | 0570-back-pause.js |
| plainObj | 35882 | 1 | — | 0570-back-pause.js |
| keptInner | 35884 | 1 | — | 0570-back-pause.js |
| nameOk | 35886 | 1 | — | 0570-back-pause.js |
| textOk | 35887 | 1 | — | 0570-back-pause.js |
| defVarOk | 35888 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35889 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35892 | 2 | — | 0570-back-pause.js |
| backupValue | 35895 | 57 | — | 0570-back-pause.js |
| backupCheck | 35955 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36004 | 4 | — | 0570-back-pause.js |
| utf8Size | 36029 | 10 | — | 0570-back-pause.js |
| megabytes | 36039 | 1 | — | 0570-back-pause.js |
| groupedInt | 36040 | 1 | — | 0570-back-pause.js |
| backupOver | 36042 | 35 | — | 0570-back-pause.js |
| backupData | 36078 | 24 | — | 0570-back-pause.js |
| backupExport | 36102 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36139 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36153 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36171 | 13 | — | 0570-back-pause.js |
| backupArrived | 36185 | 7 | — | 0570-back-pause.js |
| backupSheet | 36193 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36223 | 1 | — | 0570-back-pause.js |
| defineEach | 36225 | 12 | — | 0570-back-pause.js |
| backupApply | 36237 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36288 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36289 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36322 | 3 | — | 0580-boot.js |
| activeSkin | 36325 | 1 | — | 0580-boot.js |
| skinFace | 36327 | 6 | — | 0580-boot.js |
| openSettingAt | 36334 | 8 | — | 0580-boot.js |
| openThemes | 36343 | 5 | — | 0580-boot.js |
| closeSkinTip | 36353 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36354 | 21 | skinTip | 0580-boot.js |
| tellBars | 36378 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36388 | 7 | — | 0580-boot.js |
| addKeyHint | 36396 | 4 | — | 0580-boot.js |
| syncKeyHints | 36400 | 6 | — | 0580-boot.js |
| fitKeyHints | 36408 | 13 | — | 0580-boot.js |
| applyTheme | 36422 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36453 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36477 | 20 | — | 0580-boot.js |
| chooseLanguage | 36500 | 5 | — | 0580-boot.js |
| langAutoLabel | 36506 | 5 | — | 0580-boot.js |
| langAutoNote | 36511 | 1 | — | 0580-boot.js |
| setLanguage | 36512 | 25 | — | 0580-boot.js |
| boot | 36561 | 28 | — | 0580-boot.js |
| startupMark | 36594 | 8 | — | 0580-boot.js |
| startEngine | 36602 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
