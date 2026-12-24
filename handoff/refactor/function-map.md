# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,662、ページの関数の一番上の関数 1,622、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22768 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30654 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29685 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24155 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5038 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22512 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25591 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27552 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13391 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34170 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16322 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24807 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21598 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32415 | 193 | tools | 0480-tools-1.js |
| openWhole | 8775 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18916 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31392 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20591 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19682 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16545 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21390 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29285 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11129 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32168 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17108 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25944 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16067 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4514 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15819 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14094 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11292 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1725 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2717 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27786 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10508 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1732 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2222 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2458 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26114 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7904 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2682 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26242 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29558 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1729 | 47 | 2 | keepLine, releaseKept |
| histSel | 1707 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1734 | 7 | 2 | liveCell, liveCellOff |
| page | 2016 | 7 | 2 | setPage, settingsChanged |
| sugData | 12212 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1709 | 5 | 2 | memAdd, memOp |
| backupTip | 36290 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1707 | 4 | 2 | closeNews, showNews |
| fromBand | 1735 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5004 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5004 | 3 | 2 | commit, commitWork |
| skinTip | 36355 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1707 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1734 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1805 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1733 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5004 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11669 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12212 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35002 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26990 | 4 | 1 | digitsMark |
| histReveal | 1738 | 3 | 1 | revealHistLine |
| pinch | 1865 | 3 | 1 | bindPinch |
| engineName | 34515 | 3 | 1 | startEngine |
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
| openWhole | 8775 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8964 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9026 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9058 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9079 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10193 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10207 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10210 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10216 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10217 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10234 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10238 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10239 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10251 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10261 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10323 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10363 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10492 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10534 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10541 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10542 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10554 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10555 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10556 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10557 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10563 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10589 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10597 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10663 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10705 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10714 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10723 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10732 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10742 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10756 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10772 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10777 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10789 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10790 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10792 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10795 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10801 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10814 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10815 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10817 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10824 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10842 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10853 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10858 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10872 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10888 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10902 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10903 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10952 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10954 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10997 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11015 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11023 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11044 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11045 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11058 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11074 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11108 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11124 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11129 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11284 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11293 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11311 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11320 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11341 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11347 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11368 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11374 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11384 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11399 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11431 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11436 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11475 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11504 | 17 | — | 0150-a-line-of-the.js |
| panel | 11523 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11568 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11641 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11649 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11670 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11675 | 14 | — | 0160-examples.js |
| runStarter | 11689 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11699 | 1 | — | 0160-examples.js |
| useExample | 11841 | 5 | — | 0160-examples.js |
| openExamples | 11846 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11880 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11915 | 7 | — | 0170-catalogs.js |
| catName | 11959 | 1 | — | 0170-catalogs.js |
| openCatalog | 12078 | 73 | — | 0170-catalogs.js |
| catalogRow | 12151 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12185 | 11 | — | 0170-catalogs.js |
| useItem | 12196 | 5 | — | 0170-catalogs.js |
| unitText | 12238 | 5 | — | 0170-catalogs.js |
| loadSugData | 12243 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12250 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12278 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12294 | 15 | — | 0170-catalogs.js |
| unitsIn | 12311 | 14 | — | 0170-catalogs.js |
| unitNote | 12325 | 1 | — | 0170-catalogs.js |
| conversionChips | 12360 | 13 | — | 0170-catalogs.js |
| nameChips | 12375 | 40 | — | 0170-catalogs.js |
| unitCategory | 12416 | 4 | — | 0170-catalogs.js |
| showSuggest | 12420 | 11 | — | 0170-catalogs.js |
| applySuggest | 12432 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12453 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12495 | 62 | — | 0170-catalogs.js |
| argContext | 12562 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12580 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12616 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12644 | 1 | — | 0180-plot.js |
| topParts | 12646 | 12 | — | 0180-plot.js |
| topEquals | 12659 | 9 | — | 0180-plot.js |
| polarText | 12669 | 1 | — | 0180-plot.js |
| lineItems | 12671 | 28 | — | 0180-plot.js |
| equal2dKey | 12703 | 1 | — | 0180-plot.js |
| equal2dFor | 12704 | 9 | — | 0180-plot.js |
| plotItems | 12713 | 7 | — | 0180-plot.js |
| itemDefines | 12723 | 1 | — | 0180-plot.js |
| boxKind | 12738 | 1 | — | 0180-plot.js |
| tRange | 12740 | 1 | — | 0180-plot.js |
| sampleCurve | 12742 | 27 | — | 0180-plot.js |
| marchCells | 12771 | 48 | — | 0180-plot.js |
| gridAxis | 12819 | 1 | — | 0180-plot.js |
| computeImplicit | 12821 | 50 | — | 0180-plot.js |
| implicitWindow | 12872 | 8 | — | 0180-plot.js |
| shownExpr | 12883 | 1 | — | 0180-plot.js |
| setItems | 12884 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12924 | 1 | — | 0190-sliders.js |
| sliderLetters | 12926 | 10 | — | 0190-sliders.js |
| withSliders | 12937 | 8 | — | 0190-sliders.js |
| sliderOf | 12948 | 9 | — | 0190-sliders.js |
| sliderSet | 12957 | 5 | — | 0190-sliders.js |
| sliderValues | 12962 | 5 | — | 0190-sliders.js |
| sliderShown | 12967 | 1 | — | 0190-sliders.js |
| sliderBox | 12970 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13098 | 22 | — | 0190-sliders.js |
| sliderGif | 13122 | 39 | — | 0190-sliders.js |
| frameWithBand | 13162 | 12 | — | 0190-sliders.js |
| closedCurve | 13176 | 6 | — | 0190-sliders.js |
| selfCrossings | 13188 | 35 | — | 0190-sliders.js |
| crossesItself | 13223 | 38 | — | 0190-sliders.js |
| overlapShare | 13264 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13300 | 1 | — | 0190-sliders.js |
| curveValue | 13301 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13317 | 23 | — | 0190-sliders.js |
| computeCurves | 13340 | 12 | — | 0190-sliders.js |
| curvesBox | 13353 | 8 | — | 0190-sliders.js |
| drawCurves | 13361 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13381 | 10 | — | 0190-sliders.js |
| openPlot | 13391 | 207 | — | 0190-sliders.js |
| openPlotWith | 13606 | 30 | — | 0190-sliders.js |
| askEngine | 13641 | 4 | — | 0190-sliders.js |
| askNumber | 13650 | 4 | — | 0190-sliders.js |
| askText | 13656 | 1 | — | 0190-sliders.js |
| withoutC | 13660 | 8 | — | 0190-sliders.js |
| applyPending | 13669 | 45 | — | 0190-sliders.js |
| compute | 13714 | 98 | — | 0190-sliders.js |
| autoView | 13812 | 50 | — | 0190-sliders.js |
| ctlRoom | 13863 | 4 | — | 0190-sliders.js |
| withoutRoom | 13868 | 5 | — | 0190-sliders.js |
| gifRoom | 13874 | 5 | — | 0190-sliders.js |
| niceStep | 13879 | 6 | — | 0190-sliders.js |
| engineNum | 13887 | 3 | — | 0190-sliders.js |
| fmt | 13891 | 7 | — | 0190-sliders.js |
| gridValues | 13900 | 8 | — | 0190-sliders.js |
| viewOk | 13909 | 4 | — | 0190-sliders.js |
| draw | 13913 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14024 | 27 | — | 0190-sliders.js |
| shortValue | 14053 | 10 | — | 0190-sliders.js |
| zoom | 14063 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14094 | 134 | — | 0190-sliders.js |
| showPoint | 14228 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14254 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14302 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14303 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14308 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14324 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14328 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14329 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14344 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14373 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14383 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14404 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14456 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14467 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14478 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14489 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14499 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14525 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14541 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14562 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14569 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14576 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14595 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14613 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14615 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14628 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14655 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14657 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14662 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14675 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14683 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14685 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14705 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14728 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14734 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14741 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14760 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14791 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14803 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14816 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14818 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14823 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14829 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14830 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14832 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14833 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14840 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14851 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14879 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14947 | 62 | — | 0230-area.js |
| syncAreaBox | 15010 | 8 | — | 0230-area.js |
| setAreaOpen | 15020 | 11 | — | 0230-area.js |
| revToggled | 15033 | 11 | — | 0230-area.js |
| revFailed | 15052 | 6 | — | 0230-area.js |
| revLit | 15058 | 1 | — | 0230-area.js |
| revTo3d | 15059 | 25 | — | 0230-area.js |
| revHint | 15086 | 13 | — | 0230-area.js |
| revReady | 15101 | 7 | — | 0230-area.js |
| buildShapes | 15112 | 27 | — | 0230-area.js |
| buildShapes2d | 15139 | 1 | — | 0230-area.js |
| drawShape2d | 15142 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15154 | 23 | — | 0230-area.js |
| areaG | 15177 | 1 | — | 0230-area.js |
| areaTyped | 15181 | 1 | — | 0230-area.js |
| areaPairChanged | 15182 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15254 | 16 | — | 0230-area.js |
| findCrossings | 15274 | 35 | — | 0230-area.js |
| crossingsOver | 15312 | 12 | — | 0230-area.js |
| niceNumber | 15326 | 14 | — | 0230-area.js |
| short | 15340 | 1 | — | 0230-area.js |
| numberPart | 15342 | 4 | — | 0230-area.js |
| splitRoots | 15347 | 8 | — | 0230-area.js |
| computeArea | 15358 | 11 | — | 0230-area.js |
| areaNotDrawn | 15370 | 10 | — | 0230-area.js |
| areaKey | 15381 | 4 | — | 0230-area.js |
| showAreaMode | 15385 | 7 | — | 0230-area.js |
| setAreaMode | 15392 | 11 | — | 0230-area.js |
| revealArea | 15404 | 9 | — | 0230-area.js |
| computeAreaOnly | 15414 | 75 | — | 0230-area.js |
| seriesY | 15491 | 11 | — | 0230-area.js |
| drawArea | 15502 | 88 | — | 0230-area.js |
| fmtK | 15591 | 5 | — | 0230-area.js |
| revState | 15597 | 4 | — | 0230-area.js |
| revUndoable | 15601 | 12 | — | 0230-area.js |
| revRestore | 15613 | 7 | — | 0230-area.js |
| revOpen | 15621 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15640 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15641 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15643 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15648 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15660 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15663 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15678 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15712 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15719 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15727 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15748 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15758 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15762 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15817 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15819 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15957 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15984 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16067 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16211 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16243 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16256 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16272 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16273 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16275 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16287 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16300 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16307 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16311 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16322 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16528 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16545 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16710 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16728 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16731 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16755 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16775 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16782 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16807 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16820 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16886 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16999 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17034 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17047 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17077 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17099 | 1 | — | 0260-volume.js |
| shapeTo3d | 17101 | 7 | — | 0260-volume.js |
| buildVolume3d | 17108 | 143 | — | 0260-volume.js |
| volumeAuto | 17253 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17265 | 6 | — | 0260-volume.js |
| drawSphere | 17273 | 26 | — | 0260-volume.js |
| clearVolume | 17300 | 8 | — | 0260-volume.js |
| setVolumeShade | 17310 | 15 | — | 0260-volume.js |
| solidNow | 17333 | 7 | — | 0260-volume.js |
| showSolidValues | 17340 | 17 | — | 0260-volume.js |
| solidRefresh | 17358 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17363 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17370 | 30 | — | 0260-volume.js |
| volumeSetup | 17401 | 10 | — | 0260-volume.js |
| realRegion | 17421 | 10 | — | 0260-volume.js |
| findRealRegion | 17431 | 58 | — | 0260-volume.js |
| signChanges | 17490 | 9 | — | 0260-volume.js |
| polar | 17499 | 1 | — | 0260-volume.js |
| regionExpr | 17502 | 6 | — | 0260-volume.js |
| regionNumeric | 17510 | 10 | — | 0260-volume.js |
| regionDigits | 17521 | 1 | — | 0260-volume.js |
| regionExact | 17527 | 1 | — | 0260-volume.js |
| regionIntegral | 17530 | 9 | — | 0260-volume.js |
| aboutValue | 17540 | 1 | — | 0260-volume.js |
| computeVolume | 17543 | 32 | — | 0260-volume.js |
| encOffer | 17578 | 9 | — | 0260-volume.js |
| computeSurface | 17589 | 64 | — | 0260-volume.js |
| encD | 17676 | 1 | — | 0260-volume.js |
| encGrid | 17678 | 5 | — | 0260-volume.js |
| encParts | 17684 | 22 | — | 0260-volume.js |
| encEdge | 17708 | 14 | — | 0260-volume.js |
| nearSimples | 17723 | 12 | — | 0260-volume.js |
| nearSimple | 17735 | 1 | — | 0260-volume.js |
| shiftSq | 17737 | 1 | — | 0260-volume.js |
| encValues | 17739 | 1 | — | 0260-volume.js |
| encRound | 17741 | 39 | — | 0260-volume.js |
| encRect | 17782 | 33 | — | 0260-volume.js |
| encSum | 17817 | 28 | — | 0260-volume.js |
| encNumeric | 17847 | 6 | — | 0260-volume.js |
| encText | 17854 | 12 | — | 0260-volume.js |
| encExpr | 17868 | 13 | — | 0260-volume.js |
| encIntegral | 17883 | 20 | — | 0260-volume.js |
| encRegion | 17906 | 34 | — | 0260-volume.js |
| computeEnclosed | 17941 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18031 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18032 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18045 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18057 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18078 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18080 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18180 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18253 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18270 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18270 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18272 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18279 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18294 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18302 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18308 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18342 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18352 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18364 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18448 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18454 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18463 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18535 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18537 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18546 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18571 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18602 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18668 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18688 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18701 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18712 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18713 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18719 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18769 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18770 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18776 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18800 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18809 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18840 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18847 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18850 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18857 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18875 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18879 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18903 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18910 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18915 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18916 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19100 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19113 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19163 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19171 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19187 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19221 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19239 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19240 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19247 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19253 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19265 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19270 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19285 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19304 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19325 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19375 | 10 | — | 0290-3d-plot-1.js |
| labText | 19386 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19389 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19390 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19401 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19416 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19421 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19440 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19455 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19484 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19486 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19488 | 1 | — | 0290-3d-plot-1.js |
| digits | 19490 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19500 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19504 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19511 | 29 | — | 0290-3d-plot-1.js |
| digText | 19541 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19550 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19552 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19554 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19558 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19570 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19650 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19659 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19675 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19682 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19855 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19882 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19911 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19932 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19944 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19957 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19970 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20028 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20031 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20060 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20138 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20169 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20210 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20255 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20262 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20268 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20277 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20282 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20288 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20289 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20290 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20294 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20295 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20296 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20304 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20356 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20380 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20437 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20467 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20498 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20522 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20529 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20584 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20591 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20802 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20821 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20864 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20867 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20868 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20870 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20874 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20880 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20995 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21044 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21064 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21199 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21212 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21269 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21390 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21555 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21598 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21798 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21819 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21821 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21832 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21851 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21882 | 1 | — | 0310-3d-plot-3.js |
| pp | 21884 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21887 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21894 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21904 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21911 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21949 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21989 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21997 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22004 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22034 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22036 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22043 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22060 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22074 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22149 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22264 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22334 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22363 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22416 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22441 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22500 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22512 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22764 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22768 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23551 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23564 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23585 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23616 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23836 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23837 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23839 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23848 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23849 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23854 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23855 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23861 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23872 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23873 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23886 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23919 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23933 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23953 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23976 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24000 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24021 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24036 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24056 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24082 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24092 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24116 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24129 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24155 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24692 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24698 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24700 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24719 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24777 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24781 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24787 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24795 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24807 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25011 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25014 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25017 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25018 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25019 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25045 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25052 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25064 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25073 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25093 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25116 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25122 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25126 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25145 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25183 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25227 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25261 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25263 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25264 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25270 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25272 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25284 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25297 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25309 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25320 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25339 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25352 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25374 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25381 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25393 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25398 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25443 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25471 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25486 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25523 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25591 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25811 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25836 | 14 | — | 0380-user-definitions.js |
| noteNames | 25851 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25870 | 8 | — | 0380-user-definitions.js |
| noArgument | 25879 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25880 | 27 | — | 0380-user-definitions.js |
| renameDef | 25911 | 9 | — | 0380-user-definitions.js |
| defsNow | 25921 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25927 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25943 | 1 | — | 0380-user-definitions.js |
| openDefs | 25944 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26088 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26096 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26115 | 9 | — | 0390-exchange-rates.js |
| openRates | 26124 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26158 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26168 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26169 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26178 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26189 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26199 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26243 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26264 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26276 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26289 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26302 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26303 | 28 | — | 0400-history-search-selection.js |
| selKey | 26336 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26337 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26361 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26386 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26394 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26423 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26431 | 12 | — | 0400-history-search-selection.js |
| selMore | 26443 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26516 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26521 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26533 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26534 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26550 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26559 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26584 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26609 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26623 | 7 | — | 0410-memory-keys.js |
| showMemory | 26630 | 9 | — | 0410-memory-keys.js |
| memOp | 26645 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26662 | 3 | — | 0410-memory-keys.js |
| memAdd | 26665 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26724 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26729 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26746 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26756 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26762 | 5 | — | 0420-what-is-new.js |
| closeNews | 26769 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26770 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26821 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26844 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26845 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26848 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26859 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26861 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26890 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26900 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26905 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26914 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26964 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26966 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26982 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26991 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27000 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27018 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27040 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27058 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27067 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27084 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27087 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27093 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27102 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27112 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27123 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27147 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27168 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27169 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27183 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27189 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27195 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27210 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27314 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27321 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27349 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27355 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27364 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27371 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27378 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27380 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27386 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27391 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27396 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27397 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27398 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27407 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27412 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27423 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27430 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27454 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27457 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27474 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27505 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27512 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27515 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27518 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27522 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27533 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27552 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27771 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27789 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27791 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27799 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27802 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27811 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27818 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27825 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27853 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27854 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27858 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27870 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27884 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27946 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27979 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28067 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28080 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28113 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28177 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28179 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28217 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28248 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28270 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28329 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28339 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28349 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28447 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28521 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28570 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28644 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28684 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28690 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28748 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28755 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28757 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28777 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28778 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28779 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28781 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28785 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28831 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28846 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28850 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28856 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28862 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28908 | 1 | — | 0450-conversion.js |
| fuelFrom | 28909 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28912 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28931 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28933 | 5 | — | 0460-statistics-1.js |
| statNum | 28939 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28954 | 5 | — | 0460-statistics-1.js |
| statVal | 28963 | 4 | — | 0460-statistics-1.js |
| statPlain | 28975 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28986 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28998 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29010 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29023 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29030 | 4 | — | 0460-statistics-1.js |
| statMedian | 29040 | 1 | — | 0460-statistics-1.js |
| statSum | 29044 | 5 | — | 0460-statistics-1.js |
| statOne | 29050 | 17 | — | 0460-statistics-1.js |
| allSame | 29070 | 1 | — | 0460-statistics-1.js |
| statLine | 29073 | 17 | — | 0460-statistics-1.js |
| statR2 | 29092 | 10 | — | 0460-statistics-1.js |
| statModels | 29103 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29222 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29235 | 20 | — | 0460-statistics-1.js |
| slipKey | 29283 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29285 | 155 | — | 0460-statistics-1.js |
| importDecode | 29455 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29472 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29493 | 7 | — | 0460-statistics-1.js |
| importParse | 29501 | 33 | — | 0460-statistics-1.js |
| importFailText | 29534 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29545 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29560 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29635 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29659 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29665 | 2 | — | 0460-statistics-1.js |
| noteWord | 29669 | 1 | — | 0460-statistics-1.js |
| noteUses | 29671 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29685 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30359 | 9 | — | 0460-statistics-1.js |
| DISTS | 30369 | 7 | — | 0460-statistics-1.js |
| distCheck | 30378 | 7 | — | 0460-statistics-1.js |
| distPdf | 30386 | 14 | — | 0460-statistics-1.js |
| distMoments | 30421 | 7 | — | 0470-statistics-2.js |
| distRange | 30428 | 8 | — | 0470-statistics-2.js |
| distExpr | 30442 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30459 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30502 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30530 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30546 | 8 | — | 0470-statistics-2.js |
| tickNum | 30554 | 1 | — | 0470-statistics-2.js |
| binStep | 30558 | 10 | — | 0470-statistics-2.js |
| statPoly | 30569 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30590 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30592 | 1 | — | 0470-statistics-2.js |
| statsNow | 30598 | 1 | — | 0470-statistics-2.js |
| statsWith | 30605 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30617 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30640 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30654 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31392 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31779 | 1 | — | 0480-tools-1.js |
| toolMatches | 31780 | 6 | — | 0480-tools-1.js |
| toolTexts | 31791 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31804 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31813 | 4 | — | 0480-tools-1.js |
| toolMoment | 31822 | 1 | — | 0480-tools-1.js |
| toolCopy | 31823 | 1 | — | 0480-tools-1.js |
| toolKeep | 31824 | 1 | — | 0480-tools-1.js |
| toolMemo | 31826 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31827 | 1 | — | 0480-tools-1.js |
| itApi | 31828 | 8 | — | 0480-tools-1.js |
| loadCAD | 31837 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31843 | 4 | — | 0480-tools-1.js |
| cadApi | 31847 | 12 | — | 0480-tools-1.js |
| openCAD | 31859 | 4 | — | 0480-tools-1.js |
| pickCad | 31865 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31890 | 8 | — | 0480-tools-1.js |
| cadArrived | 31898 | 26 | — | 0480-tools-1.js |
| loadAR | 31925 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31928 | 4 | — | 0480-tools-1.js |
| arApi | 31934 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31941 | 3 | — | 0480-tools-1.js |
| loadTech | 31947 | 4 | — | 0480-tools-1.js |
| jsonOf | 31951 | 1 | — | 0480-tools-1.js |
| techApi | 31952 | 23 | — | 0480-tools-1.js |
| openTech | 31975 | 3 | — | 0480-tools-1.js |
| addToolLine | 31980 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31994 | 1 | — | 0480-tools-1.js |
| itKindOf | 31999 | 15 | — | 0480-tools-1.js |
| itWork | 32014 | 4 | — | 0480-tools-1.js |
| itPreview | 32019 | 8 | — | 0480-tools-1.js |
| itCommit | 32028 | 8 | — | 0480-tools-1.js |
| updateItBand | 32039 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32055 | 3 | — | 0480-tools-1.js |
| useTool | 32058 | 11 | — | 0480-tools-1.js |
| toolRow | 32069 | 5 | — | 0480-tools-1.js |
| openTools | 32074 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32140 | 2 | — | 0480-tools-1.js |
| PV | 32143 | 23 | — | 0480-tools-1.js |
| PHYS | 32168 | 144 | — | 0480-tools-1.js |
| sigDigits | 32313 | 8 | — | 0480-tools-1.js |
| sigRound | 32323 | 13 | — | 0480-tools-1.js |
| unitShow | 32337 | 1 | — | 0480-tools-1.js |
| supNum | 32338 | 1 | — | 0480-tools-1.js |
| unitDim | 32341 | 8 | — | 0480-tools-1.js |
| physValue | 32351 | 15 | — | 0480-tools-1.js |
| physParse | 32367 | 6 | — | 0480-tools-1.js |
| physSolve | 32374 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32415 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32616 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32617 | 1 | — | 0480-tools-1.js |
| prRng | 32620 | 5 | — | 0480-tools-1.js |
| prGcd | 32625 | 1 | — | 0480-tools-1.js |
| prQ | 32626 | 1 | — | 0480-tools-1.js |
| prQtext | 32627 | 1 | — | 0480-tools-1.js |
| prPoly | 32630 | 9 | — | 0480-tools-1.js |
| prMake | 32640 | 75 | — | 0480-tools-1.js |
| prSteps | 32716 | 1 | — | 0480-tools-1.js |
| prAsk | 32717 | 6 | — | 0480-tools-1.js |
| prAnswer | 32724 | 8 | — | 0480-tools-1.js |
| prParts | 32733 | 7 | — | 0480-tools-1.js |
| prJudge | 32741 | 23 | — | 0480-tools-1.js |
| prHint | 32765 | 11 | — | 0480-tools-1.js |
| prRedo | 32776 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32777 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32778 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32782 | 2 | — | 0480-tools-1.js |
| prIsIT | 32784 | 1 | — | 0480-tools-1.js |
| prSub | 32785 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32786 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32787 | 76 | — | 0480-tools-1.js |
| prAskIT | 32863 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32889 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32901 | 18 | — | 0480-tools-1.js |
| prHintIT | 32920 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32948 | 32 | — | 0480-tools-1.js |
| itGoName | 33096 | 6 | — | 0490-tools-2.js |
| itGo | 33102 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33107 | 23 | — | 0490-tools-2.js |
| openITIndex | 33130 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33144 | 13 | — | 0490-tools-2.js |
| prPrint | 33157 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33167 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33277 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33361 | 1 | — | 0490-tools-2.js |
| cardOf | 33370 | 1 | — | 0490-tools-2.js |
| levelName | 33371 | 1 | — | 0490-tools-2.js |
| openLearn | 33372 | 30 | — | 0490-tools-2.js |
| cardGraph | 33403 | 34 | — | 0490-tools-2.js |
| cardExample | 33441 | 18 | — | 0490-tools-2.js |
| cardSection | 33459 | 1 | — | 0490-tools-2.js |
| symLearned | 33476 | 1 | — | 0490-tools-2.js |
| symDictInto | 33477 | 26 | — | 0490-tools-2.js |
| symExample | 33507 | 7 | — | 0490-tools-2.js |
| symSlider | 33515 | 25 | — | 0490-tools-2.js |
| openSymCard | 33541 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33568 | 33 | — | 0490-tools-2.js |
| openCard | 33602 | 34 | — | 0490-tools-2.js |
| autoArgs | 33637 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33647 | 27 | — | 0490-tools-2.js |
| keyWhere | 33678 | 8 | — | 0490-tools-2.js |
| howShown | 33686 | 1 | — | 0490-tools-2.js |
| howGo | 33687 | 1 | — | 0490-tools-2.js |
| howRow | 33688 | 9 | — | 0490-tools-2.js |
| cardForLine | 33698 | 24 | — | 0490-tools-2.js |
| cardKeys | 33723 | 1 | — | 0490-tools-2.js |
| cardHow | 33728 | 7 | — | 0490-tools-2.js |
| lsE | 33736 | 1 | — | 0490-tools-2.js |
| lsS | 33737 | 1 | — | 0490-tools-2.js |
| ownText | 33739 | 1 | — | 0490-tools-2.js |
| lessonFill | 33750 | 10 | — | 0490-tools-2.js |
| prHow | 33762 | 1 | — | 0490-tools-2.js |
| unitSheet | 33765 | 10 | — | 0490-tools-2.js |
| newestLine | 33778 | 1 | — | 0490-tools-2.js |
| openToolId | 33779 | 1 | — | 0490-tools-2.js |
| open3dTry | 33780 | 7 | — | 0490-tools-2.js |
| needLine | 33787 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33788 | 36 | — | 0490-tools-2.js |
| openAppCard | 33824 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33843 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33848 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33856 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33868 | 8 | — | 0500-lists.js |
| openLists | 33876 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33886 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33953 | 2 | — | 0510-result-actions.js |
| copyActs | 33955 | 1 | — | 0510-result-actions.js |
| valueSheet | 33956 | 6 | — | 0510-result-actions.js |
| resultSheet | 33970 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33983 | 7 | — | 0510-result-actions.js |
| keepResult | 33997 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34170 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34375 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34412 | 11 | — | 0520-settings.js |
| fitBar | 34429 | 8 | — | 0520-settings.js |
| fitEntry | 34451 | 12 | — | 0520-settings.js |
| fieldInSight | 34464 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34474 | 10 | — | 0520-settings.js |
| precisionSheet | 34485 | 14 | — | 0520-settings.js |
| cycle | 34499 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34525 | 5 | — | 0530-about.js |
| shareApp | 34531 | 6 | — | 0530-about.js |
| sendFeedback | 34539 | 9 | — | 0530-about.js |
| openAbout | 34548 | 51 | — | 0530-about.js |
| loadLicenses | 34600 | 10 | — | 0530-about.js |
| openLicenses | 34610 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34640 | 1 | — | 0540-pro.js |
| proPrompt | 34646 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34683 | 5 | — | 0540-pro.js |
| openTerms | 34691 | 1 | — | 0540-pro.js |
| cautionLine | 34697 | 4 | — | 0540-pro.js |
| joinSentences | 34702 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34707 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34719 | 1 | — | 0540-pro.js |
| PRO_LINE | 34721 | 24 | — | 0540-pro.js |
| PRO_INFO | 34746 | 32 | — | 0540-pro.js |
| proFeatures | 34782 | 7 | — | 0540-pro.js |
| proIco | 34812 | 6 | — | 0540-pro.js |
| freeFeatures | 34819 | 6 | — | 0540-pro.js |
| openPro | 34825 | 7 | — | 0540-pro.js |
| proStrip | 34836 | 18 | — | 0540-pro.js |
| fillPro | 34854 | 78 | — | 0540-pro.js |
| buyPro | 34932 | 4 | — | 0540-pro.js |
| restorePro | 34936 | 5 | — | 0540-pro.js |
| proChanged | 34942 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34958 | 30 | — | 0550-export.js |
| plainNumber | 34993 | 4 | — | 0550-export.js |
| clearHistImport | 35005 | 4 | histImport | 0550-export.js |
| importHistory | 35009 | 6 | histImport | 0550-export.js |
| csvContext | 35030 | 6 | — | 0550-export.js |
| readContext | 35036 | 13 | — | 0550-export.js |
| mapSnapshot | 35049 | 1 | — | 0550-export.js |
| fitFormOk | 35054 | 1 | — | 0550-export.js |
| histArith | 35055 | 1 | — | 0550-export.js |
| histValueOk | 35056 | 1 | — | 0550-export.js |
| saysExact | 35059 | 1 | — | 0550-export.js |
| keptValueOk | 35060 | 1 | — | 0550-export.js |
| histDec | 35068 | 1 | — | 0550-export.js |
| histKindCell | 35076 | 1 | — | 0550-export.js |
| histValueCell | 35083 | 1 | — | 0550-export.js |
| histSolFits | 35086 | 9 | — | 0550-export.js |
| histValueFits | 35098 | 21 | — | 0550-export.js |
| histToolFromFile | 35123 | 15 | — | 0550-export.js |
| withZeros | 35140 | 1 | — | 0550-export.js |
| histKeyExpr | 35141 | 1 | — | 0550-export.js |
| histFromComma | 35143 | 7 | — | 0550-export.js |
| histFromFile | 35154 | 6 | — | 0550-export.js |
| histExprFromFile | 35163 | 4 | — | 0550-export.js |
| histMinute | 35169 | 1 | — | 0550-export.js |
| histFileSame | 35182 | 23 | — | 0550-export.js |
| histAnswerKey | 35208 | 6 | — | 0550-export.js |
| histSameLine | 35217 | 2 | — | 0550-export.js |
| renumberRead | 35223 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35238 | 6 | — | 0550-export.js |
| parseHistoryFile | 35245 | 91 | — | 0550-export.js |
| histCsvKey | 35361 | 1 | — | 0550-export.js |
| readHistoryFile | 35370 | 85 | histPinned | 0550-export.js |
| historyFileText | 35459 | 1 | — | 0550-export.js |
| exportHistory | 35462 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35493 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35498 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35506 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35516 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35522 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35531 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35549 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35579 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35602 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35609 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35644 | 7 | — | 0570-back-pause.js |
| resetKeys | 35655 | 5 | — | 0570-back-pause.js |
| resetSheet | 35660 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35685 | 12 | — | 0570-back-pause.js |
| undoReady | 35699 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35703 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35705 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35708 | 7 | — | 0570-back-pause.js |
| resetAll | 35715 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35745 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35754 | 23 | — | 0570-back-pause.js |
| defsOf | 35777 | 1 | — | 0570-back-pause.js |
| namesGone | 35779 | 10 | — | 0570-back-pause.js |
| putBackLater | 35792 | 7 | — | 0570-back-pause.js |
| lostSheet | 35801 | 10 | — | 0570-back-pause.js |
| resetUndo | 35811 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35872 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35881 | 4 | — | 0570-back-pause.js |
| plainObj | 35885 | 1 | — | 0570-back-pause.js |
| keptInner | 35887 | 1 | — | 0570-back-pause.js |
| nameOk | 35889 | 1 | — | 0570-back-pause.js |
| textOk | 35890 | 1 | — | 0570-back-pause.js |
| defVarOk | 35891 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35892 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35895 | 2 | — | 0570-back-pause.js |
| backupValue | 35898 | 57 | — | 0570-back-pause.js |
| backupCheck | 35958 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36007 | 4 | — | 0570-back-pause.js |
| utf8Size | 36032 | 10 | — | 0570-back-pause.js |
| megabytes | 36042 | 1 | — | 0570-back-pause.js |
| groupedInt | 36043 | 1 | — | 0570-back-pause.js |
| backupOver | 36045 | 35 | — | 0570-back-pause.js |
| backupData | 36081 | 24 | — | 0570-back-pause.js |
| backupExport | 36105 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36142 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36156 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36174 | 13 | — | 0570-back-pause.js |
| backupArrived | 36188 | 7 | — | 0570-back-pause.js |
| backupSheet | 36196 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36226 | 1 | — | 0570-back-pause.js |
| defineEach | 36228 | 12 | — | 0570-back-pause.js |
| backupApply | 36240 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36291 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36292 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36325 | 3 | — | 0580-boot.js |
| activeSkin | 36328 | 1 | — | 0580-boot.js |
| skinFace | 36330 | 6 | — | 0580-boot.js |
| openSettingAt | 36337 | 8 | — | 0580-boot.js |
| openThemes | 36346 | 5 | — | 0580-boot.js |
| closeSkinTip | 36356 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36357 | 21 | skinTip | 0580-boot.js |
| tellBars | 36381 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36391 | 7 | — | 0580-boot.js |
| addKeyHint | 36399 | 4 | — | 0580-boot.js |
| syncKeyHints | 36403 | 6 | — | 0580-boot.js |
| fitKeyHints | 36411 | 13 | — | 0580-boot.js |
| applyTheme | 36425 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36456 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36480 | 20 | — | 0580-boot.js |
| chooseLanguage | 36503 | 5 | — | 0580-boot.js |
| langAutoLabel | 36509 | 5 | — | 0580-boot.js |
| langAutoNote | 36514 | 1 | — | 0580-boot.js |
| setLanguage | 36515 | 25 | — | 0580-boot.js |
| boot | 36564 | 28 | — | 0580-boot.js |
| startupMark | 36597 | 8 | — | 0580-boot.js |
| startEngine | 36605 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
