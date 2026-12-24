# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,664、ページの関数の一番上の関数 1,624、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22770 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30656 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29687 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24157 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5043 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22514 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25593 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27554 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13393 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34172 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16324 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24809 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21600 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32417 | 193 | tools | 0480-tools-1.js |
| openWhole | 8780 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18918 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31394 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20593 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19684 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16547 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21392 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29287 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11131 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32170 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17110 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25946 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16069 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4519 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15821 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14096 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11294 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1725 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2717 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27788 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1591 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10510 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1732 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2222 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2458 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26116 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7909 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2682 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26244 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29560 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1729 | 47 | 2 | keepLine, releaseKept |
| histSel | 1707 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1734 | 7 | 2 | liveCell, liveCellOff |
| page | 2016 | 7 | 2 | setPage, settingsChanged |
| sugData | 12214 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1709 | 5 | 2 | memAdd, memOp |
| backupTip | 36292 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1707 | 4 | 2 | closeNews, showNews |
| fromBand | 1735 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5009 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5009 | 3 | 2 | commit, commitWork |
| skinTip | 36357 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1707 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1734 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1805 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1733 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5009 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11671 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12214 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35004 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 44 | 1 | applyNumFmt |
| commaMode | 898 | 34 | 1 | applyNumFmt |
| engineReady | 3295 | 11 | 1 | startEngine |
| ansNos | 1608 | 9 | 1 | setAnsNos |
| PRO | 1157 | 6 | 1 | proChanged |
| keysFolded | 2266 | 6 | 1 | foldKeys |
| dualKeys | 2222 | 5 | 1 | applyDualKeys |
| histTouching | 1748 | 4 | 1 | histTouchEnd |
| rpnKeys | 2175 | 4 | 1 | buildKeypad |
| digitsSeen | 26992 | 4 | 1 | digitsMark |
| histReveal | 1738 | 3 | 1 | revealHistLine |
| pinch | 1865 | 3 | 1 | bindPinch |
| engineName | 34517 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1733 | 2 | 1 | showPreview |
| progEl | 2394 | 2 | 1 | progBand |
| previewTimer | 3295 | 2 | 1 | exprChanged |
| busyTimer | 5009 | 2 | 1 | commitWork |
| flashTimer | 5326 | 2 | 1 | flashRecorded |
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
| mlOn | 2797 | 1 | — | 0080-elements-1.js |
| mlSetup | 2808 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2839 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2841 | 1 | — | 0080-elements-1.js |
| mlFromField | 2845 | 22 | — | 0080-elements-1.js |
| mlPlain | 2867 | 6 | — | 0080-elements-1.js |
| mlChanged | 2875 | 11 | — | 0080-elements-1.js |
| mlText | 2886 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2887 | 2 | — | 0080-elements-1.js |
| mlWords | 2890 | 5 | — | 0080-elements-1.js |
| mlInsert | 2896 | 10 | — | 0080-elements-1.js |
| mlAction | 2907 | 8 | — | 0080-elements-1.js |
| action | 2915 | 91 | — | 0080-elements-1.js |
| toggleKeyboard | 3007 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3126 | 14 | — | 0080-elements-1.js |
| autosize | 3140 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3162 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3169 | 15 | — | 0080-elements-1.js |
| revealX | 3184 | 15 | — | 0080-elements-1.js |
| focusExpr | 3199 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3217 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3250 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3268 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3279 | 6 | — | 0090-elements-2.js |
| normalizeField | 3285 | 7 | — | 0090-elements-2.js |
| noteField | 3302 | 9 | — | 0090-elements-2.js |
| stepField | 3311 | 13 | — | 0090-elements-2.js |
| syncTyping | 3326 | 1 | — | 0090-elements-2.js |
| exprChanged | 3327 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3348 | 1 | — | 0090-elements-2.js |
| asRead | 3349 | 1 | — | 0090-elements-2.js |
| treeProblem | 3351 | 16 | — | 0090-elements-2.js |
| isOpen | 3368 | 1 | — | 0090-elements-2.js |
| updateMathView | 3372 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3402 | 9 | — | 0090-elements-2.js |
| mathMarks | 3414 | 9 | — | 0090-elements-2.js |
| naturalSource | 3426 | 8 | — | 0090-elements-2.js |
| revealAt | 3434 | 10 | — | 0090-elements-2.js |
| revealIn | 3445 | 5 | — | 0090-elements-2.js |
| inputNotes | 3482 | 74 | — | 0090-elements-2.js |
| withNotes | 3558 | 10 | — | 0090-elements-2.js |
| previewFor | 3570 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3595 | 9 | — | 0090-elements-2.js |
| previewRefs | 3607 | 9 | — | 0090-elements-2.js |
| runPreview | 3616 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3653 | 16 | — | 0090-elements-2.js |
| shownText | 3670 | 6 | — | 0090-elements-2.js |
| displayResult | 3676 | 6 | — | 0090-elements-2.js |
| copyResultText | 3684 | 5 | — | 0090-elements-2.js |
| latexOf | 3692 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3726 | 20 | — | 0090-elements-2.js |
| ungroupText | 3748 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3754 | 4 | — | 0090-elements-2.js |
| resultText | 3758 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3769 | 40 | — | 0090-elements-2.js |
| supText | 3822 | 1 | — | 0090-elements-2.js |
| topApprox | 3824 | 13 | — | 0090-elements-2.js |
| resultLines | 3838 | 7 | — | 0090-elements-2.js |
| hasUnits | 3846 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3852 | 7 | — | 0090-elements-2.js |
| numberNodes | 3862 | 41 | — | 0090-elements-2.js |
| plainInto | 3904 | 14 | — | 0090-elements-2.js |
| groupText | 3924 | 14 | — | 0090-elements-2.js |
| mathWords | 3942 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4006 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4037 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4074 | 7 | — | 0090-elements-2.js |
| showResult | 4081 | 20 | — | 0090-elements-2.js |
| showReply | 4101 | 1 | — | 0090-elements-2.js |
| fitLines | 4104 | 33 | — | 0090-elements-2.js |
| isMathWord | 4140 | 1 | — | 0090-elements-2.js |
| mathResult | 4143 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4283 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4284 | 6 | — | 0090-elements-2.js |
| localMessage | 4290 | 13 | — | 0090-elements-2.js |
| sayable | 4311 | 1 | — | 0090-elements-2.js |
| POLE | 4312 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4313 | 1 | — | 0090-elements-2.js |
| typedCall | 4315 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4319 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4330 | 1 | — | 0100-giac-1.js |
| casKind | 4334 | 4 | — | 0100-giac-1.js |
| lateReply | 4338 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4340 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4351 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4352 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4362 | 7 | — | 0100-giac-1.js |
| casHint | 4370 | 13 | — | 0100-giac-1.js |
| casLoad | 4386 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4390 | 9 | — | 0100-giac-1.js |
| casFailText | 4401 | 1 | — | 0100-giac-1.js |
| casPlain | 4408 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4409 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4414 | 6 | — | 0100-giac-1.js |
| casChecks | 4423 | 1 | — | 0100-giac-1.js |
| casSame | 4424 | 1 | — | 0100-giac-1.js |
| casClose | 4424 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4425 | 1 | — | 0100-giac-1.js |
| casCheck | 4425 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4432 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4462 | 21 | — | 0100-giac-1.js |
| casAngled | 4488 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4494 | 12 | — | 0100-giac-1.js |
| casSigned | 4509 | 9 | — | 0100-giac-1.js |
| casTry | 4519 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4665 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4688 | 64 | — | 0100-giac-1.js |
| whyNone | 4753 | 6 | — | 0100-giac-1.js |
| topArgs | 4760 | 10 | — | 0100-giac-1.js |
| orderNote | 4772 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4775 | 1 | — | 0100-giac-1.js |
| engineForm | 4776 | 1 | — | 0100-giac-1.js |
| exactAgain | 4787 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4798 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4836 | 15 | — | 0100-giac-1.js |
| quantityName | 4851 | 1 | — | 0100-giac-1.js |
| dimText | 4853 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4865 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4870 | 25 | — | 0100-giac-1.js |
| showPreview | 4903 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4915 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4916 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4917 | 36 | — | 0100-giac-1.js |
| inchHint | 4956 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4967 | 1 | — | 0100-giac-1.js |
| symbolNote | 4970 | 20 | — | 0100-giac-1.js |
| inchNote | 4990 | 11 | — | 0100-giac-1.js |
| cutMessage | 5002 | 6 | — | 0100-giac-1.js |
| commit | 5024 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5040 | 3 | — | 0100-giac-1.js |
| commitWork | 5043 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5320 | 1 | — | 0100-giac-1.js |
| keptStale | 5321 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5323 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5327 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5334 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5380 | 19 | — | 0100-giac-1.js |
| releaseKept | 5401 | 31 | kept | 0100-giac-1.js |
| keptCut | 5438 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5489 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5513 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5523 | 16 | — | 0100-giac-1.js |
| definitionMade | 5539 | 24 | — | 0100-giac-1.js |
| setInput | 5563 | 11 | — | 0100-giac-1.js |
| hasAns | 5580 | 1 | — | 0110-giac-2.js |
| ansResolved | 5581 | 14 | — | 0110-giac-2.js |
| ansAgain | 5600 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5624 | 7 | — | 0110-giac-2.js |
| announce | 5656 | 7 | — | 0110-giac-2.js |
| formBoxes | 5689 | 1 | — | 0110-giac-2.js |
| cfRow | 5691 | 1 | — | 0110-giac-2.js |
| cfCol | 5692 | 1 | — | 0110-giac-2.js |
| cfOp | 5693 | 1 | — | 0110-giac-2.js |
| cfBig | 5694 | 1 | — | 0110-giac-2.js |
| cfT | 5695 | 1 | — | 0110-giac-2.js |
| cfLbl | 5696 | 1 | — | 0110-giac-2.js |
| textWidth | 5796 | 1 | — | 0110-giac-2.js |
| cfTeX | 5798 | 1 | — | 0110-giac-2.js |
| renderTeX | 5799 | 4 | — | 0110-giac-2.js |
| scanBox | 5807 | 11 | — | 0110-giac-2.js |
| boxText | 5819 | 5 | — | 0110-giac-2.js |
| isName | 5824 | 1 | — | 0110-giac-2.js |
| asUnknown | 5827 | 5 | — | 0110-giac-2.js |
| formUnknown | 5835 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5837 | 9 | — | 0110-giac-2.js |
| formVar | 5847 | 5 | — | 0110-giac-2.js |
| formValue | 5852 | 10 | — | 0110-giac-2.js |
| eqNames | 5863 | 4 | — | 0110-giac-2.js |
| countEq | 5867 | 1 | — | 0110-giac-2.js |
| formProblems | 5869 | 36 | — | 0110-giac-2.js |
| formMissing | 5906 | 9 | — | 0110-giac-2.js |
| openForm | 5916 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6039 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6101 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6125 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6175 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6179 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6214 | 7 | — | 0110-giac-2.js |
| showCellPos | 6221 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6226 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6254 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6264 | 1 | — | 0110-giac-2.js |
| buildEquations | 6265 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6299 | 2 | — | 0110-giac-2.js |
| removeEquation | 6301 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6312 | 6 | — | 0110-giac-2.js |
| eqSide | 6319 | 5 | — | 0110-giac-2.js |
| solveExpr | 6324 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6338 | 4 | — | 0110-giac-2.js |
| closeForm | 6342 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6354 | 4 | — | 0110-giac-2.js |
| focusBox | 6361 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6370 | 11 | — | 0110-giac-2.js |
| formEnter | 6384 | 17 | — | 0110-giac-2.js |
| formChanged | 6401 | 68 | — | 0110-giac-2.js |
| revealResult | 6473 | 14 | — | 0110-giac-2.js |
| formInsert | 6488 | 17 | — | 0110-giac-2.js |
| formCalculate | 6505 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6538 | 8 | — | 0110-giac-2.js |
| formRestore | 6546 | 8 | — | 0110-giac-2.js |
| formRemember | 6555 | 19 | — | 0110-giac-2.js |
| keepDraft | 6577 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6582 | 5 | — | 0110-giac-2.js |
| formStep | 6588 | 14 | — | 0110-giac-2.js |
| formClear | 6602 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6613 | 23 | — | 0110-giac-2.js |
| matrixCells | 6637 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6647 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6660 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6677 | 11 | — | 0110-giac-2.js |
| pasteValue | 6690 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6698 | 10 | — | 0110-giac-2.js |
| pastedValues | 6709 | 12 | — | 0110-giac-2.js |
| pasteText | 6723 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6729 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6796 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6805 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6834 | 27 | — | 0110-giac-2.js |
| parseBlock | 6861 | 17 | — | 0110-giac-2.js |
| formPaste | 6878 | 42 | — | 0110-giac-2.js |
| splitTop | 6922 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6933 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6976 | 9 | — | 0110-giac-2.js |
| hasX | 6991 | 1 | — | 0110-giac-2.js |
| r6 | 6992 | 1 | — | 0110-giac-2.js |
| eqVars | 6993 | 4 | — | 0110-giac-2.js |
| formGraphable | 6997 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7017 | 12 | — | 0110-giac-2.js |
| around | 7029 | 1 | — | 0110-giac-2.js |
| pairText | 7030 | 1 | — | 0110-giac-2.js |
| formGraph | 7031 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7115 | 11 | — | 0120-giac-3.js |
| plotSystem | 7127 | 15 | — | 0120-giac-3.js |
| matrixRows | 7153 | 15 | — | 0120-giac-3.js |
| graphRoute | 7168 | 39 | — | 0120-giac-3.js |
| graphOf | 7207 | 23 | — | 0120-giac-3.js |
| graphLabel | 7231 | 2 | — | 0120-giac-3.js |
| plottable | 7238 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7247 | 1 | — | 0120-giac-3.js |
| beforeClose | 7249 | 4 | — | 0120-giac-3.js |
| selectBox | 7255 | 17 | — | 0120-giac-3.js |
| firstPart | 7274 | 1 | — | 0120-giac-3.js |
| referenceParts | 7288 | 1 | — | 0120-giac-3.js |
| referenceText | 7289 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7290 | 1 | — | 0120-giac-3.js |
| lineRefs | 7292 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7293 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7320 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7327 | 20 | — | 0120-giac-3.js |
| putAns | 7350 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7361 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7363 | 1 | — | 0120-giac-3.js |
| rowValue | 7394 | 8 | — | 0120-giac-3.js |
| insertText | 7405 | 1 | — | 0120-giac-3.js |
| wrapValue | 7406 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7409 | 7 | — | 0120-giac-3.js |
| roundHowText | 7417 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7423 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7429 | 1 | — | 0120-giac-3.js |
| sureZeros | 7434 | 5 | — | 0120-giac-3.js |
| farFrom | 7440 | 8 | — | 0120-giac-3.js |
| halfUlp | 7449 | 1 | — | 0120-giac-3.js |
| keptValue | 7457 | 7 | — | 0120-giac-3.js |
| applyUnc | 7466 | 1 | — | 0120-giac-3.js |
| settlePM | 7471 | 1 | — | 0120-giac-3.js |
| settleUnc | 7476 | 22 | — | 0120-giac-3.js |
| pmRight | 7515 | 1 | — | 0120-giac-3.js |
| lossKind | 7516 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7531 | 1 | — | 0120-giac-3.js |
| lossFound | 7534 | 18 | — | 0120-giac-3.js |
| settleLoss | 7554 | 34 | — | 0120-giac-3.js |
| lossPreview | 7590 | 6 | — | 0120-giac-3.js |
| decParts | 7598 | 1 | — | 0120-giac-3.js |
| sigDigits | 7600 | 1 | — | 0120-giac-3.js |
| roundSig | 7602 | 1 | — | 0120-giac-3.js |
| decAgree | 7604 | 1 | — | 0120-giac-3.js |
| curPrecision | 7606 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7610 | 1 | — | 0120-giac-3.js |
| ansBack | 7626 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7644 | 1 | — | 0120-giac-3.js |
| bigGet | 7650 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7653 | 1 | — | 0120-giac-3.js |
| bigTried | 7654 | 1 | — | 0120-giac-3.js |
| hpGet | 7655 | 1 | — | 0120-giac-3.js |
| selUnc | 7659 | 5 | — | 0120-giac-3.js |
| lineUsable | 7665 | 1 | — | 0120-giac-3.js |
| refApprox | 7667 | 6 | — | 0120-giac-3.js |
| refineRefs | 7677 | 36 | — | 0120-giac-3.js |
| askExact | 7719 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7727 | 10 | — | 0120-giac-3.js |
| knowSure | 7739 | 26 | — | 0120-giac-3.js |
| sureRefs | 7766 | 1 | — | 0120-giac-3.js |
| lineAgain | 7772 | 1 | — | 0120-giac-3.js |
| ungrouped | 7773 | 1 | — | 0120-giac-3.js |
| bigExact | 7774 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7815 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7827 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7833 | 4 | — | 0120-giac-3.js |
| insertResult | 7838 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7876 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7885 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7887 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7893 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7894 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7902 | 1 | — | 0120-giac-3.js |
| renderHistory | 7910 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7949 | 4 | — | 0120-giac-3.js |
| drawOlder | 7953 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7968 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7972 | 12 | — | 0120-giac-3.js |
| historyItem | 7985 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8048 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8074 | 16 | — | 0120-giac-3.js |
| oneItems | 8096 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8097 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8098 | 11 | — | 0120-giac-3.js |
| oneLines | 8109 | 14 | — | 0120-giac-3.js |
| edgeFade | 8125 | 6 | — | 0120-giac-3.js |
| fadeSel | 8135 | 1 | — | 0120-giac-3.js |
| fadesIn | 8136 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8149 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8158 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8184 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8235 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8236 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8244 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8278 | 93 | — | 0120-giac-3.js |
| functionOfX | 8374 | 8 | — | 0120-giac-3.js |
| outerParens | 8383 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8402 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8461 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8471 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8481 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8494 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8498 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8510 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8512 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8525 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8528 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8548 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8554 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8555 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8562 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8592 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8593 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8597 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8615 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8733 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8780 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8966 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9028 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9060 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9081 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10195 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10209 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10212 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10218 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10219 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10236 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10240 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10241 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10253 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10263 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10325 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10365 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10494 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10536 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10543 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10544 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10556 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10557 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10558 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10559 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10565 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10591 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10599 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10665 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10707 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10716 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10725 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10734 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10744 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10758 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10774 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10779 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10791 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10792 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10794 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10797 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10803 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10816 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10817 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10819 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10826 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10844 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10855 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10860 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10874 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10890 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10904 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10905 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10954 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10956 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10999 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11017 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11025 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11046 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11047 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11060 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11076 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11110 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11126 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11131 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11286 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11295 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11313 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11322 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11343 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11349 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11370 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11376 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11386 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11401 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11433 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11438 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11477 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11506 | 17 | — | 0150-a-line-of-the.js |
| panel | 11525 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11570 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11643 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11651 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11672 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11677 | 14 | — | 0160-examples.js |
| runStarter | 11691 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11701 | 1 | — | 0160-examples.js |
| useExample | 11843 | 5 | — | 0160-examples.js |
| openExamples | 11848 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11882 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11917 | 7 | — | 0170-catalogs.js |
| catName | 11961 | 1 | — | 0170-catalogs.js |
| openCatalog | 12080 | 73 | — | 0170-catalogs.js |
| catalogRow | 12153 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12187 | 11 | — | 0170-catalogs.js |
| useItem | 12198 | 5 | — | 0170-catalogs.js |
| unitText | 12240 | 5 | — | 0170-catalogs.js |
| loadSugData | 12245 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12252 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12280 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12296 | 15 | — | 0170-catalogs.js |
| unitsIn | 12313 | 14 | — | 0170-catalogs.js |
| unitNote | 12327 | 1 | — | 0170-catalogs.js |
| conversionChips | 12362 | 13 | — | 0170-catalogs.js |
| nameChips | 12377 | 40 | — | 0170-catalogs.js |
| unitCategory | 12418 | 4 | — | 0170-catalogs.js |
| showSuggest | 12422 | 11 | — | 0170-catalogs.js |
| applySuggest | 12434 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12455 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12497 | 62 | — | 0170-catalogs.js |
| argContext | 12564 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12582 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12618 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12646 | 1 | — | 0180-plot.js |
| topParts | 12648 | 12 | — | 0180-plot.js |
| topEquals | 12661 | 9 | — | 0180-plot.js |
| polarText | 12671 | 1 | — | 0180-plot.js |
| lineItems | 12673 | 28 | — | 0180-plot.js |
| equal2dKey | 12705 | 1 | — | 0180-plot.js |
| equal2dFor | 12706 | 9 | — | 0180-plot.js |
| plotItems | 12715 | 7 | — | 0180-plot.js |
| itemDefines | 12725 | 1 | — | 0180-plot.js |
| boxKind | 12740 | 1 | — | 0180-plot.js |
| tRange | 12742 | 1 | — | 0180-plot.js |
| sampleCurve | 12744 | 27 | — | 0180-plot.js |
| marchCells | 12773 | 48 | — | 0180-plot.js |
| gridAxis | 12821 | 1 | — | 0180-plot.js |
| computeImplicit | 12823 | 50 | — | 0180-plot.js |
| implicitWindow | 12874 | 8 | — | 0180-plot.js |
| shownExpr | 12885 | 1 | — | 0180-plot.js |
| setItems | 12886 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12926 | 1 | — | 0190-sliders.js |
| sliderLetters | 12928 | 10 | — | 0190-sliders.js |
| withSliders | 12939 | 8 | — | 0190-sliders.js |
| sliderOf | 12950 | 9 | — | 0190-sliders.js |
| sliderSet | 12959 | 5 | — | 0190-sliders.js |
| sliderValues | 12964 | 5 | — | 0190-sliders.js |
| sliderShown | 12969 | 1 | — | 0190-sliders.js |
| sliderBox | 12972 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13100 | 22 | — | 0190-sliders.js |
| sliderGif | 13124 | 39 | — | 0190-sliders.js |
| frameWithBand | 13164 | 12 | — | 0190-sliders.js |
| closedCurve | 13178 | 6 | — | 0190-sliders.js |
| selfCrossings | 13190 | 35 | — | 0190-sliders.js |
| crossesItself | 13225 | 38 | — | 0190-sliders.js |
| overlapShare | 13266 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13302 | 1 | — | 0190-sliders.js |
| curveValue | 13303 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13319 | 23 | — | 0190-sliders.js |
| computeCurves | 13342 | 12 | — | 0190-sliders.js |
| curvesBox | 13355 | 8 | — | 0190-sliders.js |
| drawCurves | 13363 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13383 | 10 | — | 0190-sliders.js |
| openPlot | 13393 | 207 | — | 0190-sliders.js |
| openPlotWith | 13608 | 30 | — | 0190-sliders.js |
| askEngine | 13643 | 4 | — | 0190-sliders.js |
| askNumber | 13652 | 4 | — | 0190-sliders.js |
| askText | 13658 | 1 | — | 0190-sliders.js |
| withoutC | 13662 | 8 | — | 0190-sliders.js |
| applyPending | 13671 | 45 | — | 0190-sliders.js |
| compute | 13716 | 98 | — | 0190-sliders.js |
| autoView | 13814 | 50 | — | 0190-sliders.js |
| ctlRoom | 13865 | 4 | — | 0190-sliders.js |
| withoutRoom | 13870 | 5 | — | 0190-sliders.js |
| gifRoom | 13876 | 5 | — | 0190-sliders.js |
| niceStep | 13881 | 6 | — | 0190-sliders.js |
| engineNum | 13889 | 3 | — | 0190-sliders.js |
| fmt | 13893 | 7 | — | 0190-sliders.js |
| gridValues | 13902 | 8 | — | 0190-sliders.js |
| viewOk | 13911 | 4 | — | 0190-sliders.js |
| draw | 13915 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14026 | 27 | — | 0190-sliders.js |
| shortValue | 14055 | 10 | — | 0190-sliders.js |
| zoom | 14065 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14096 | 134 | — | 0190-sliders.js |
| showPoint | 14230 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14256 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14304 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14305 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14310 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14326 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14330 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14331 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14346 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14375 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14385 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14406 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14458 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14462 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14469 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14480 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14491 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14501 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14527 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14543 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14564 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14571 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14578 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14597 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14615 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14617 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14630 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14657 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14659 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14664 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14677 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14685 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14687 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14707 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14730 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14736 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14743 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14762 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14793 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14805 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14818 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14820 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14825 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14831 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14832 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14834 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14835 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14842 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14853 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14881 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14949 | 62 | — | 0230-area.js |
| syncAreaBox | 15012 | 8 | — | 0230-area.js |
| setAreaOpen | 15022 | 11 | — | 0230-area.js |
| revToggled | 15035 | 11 | — | 0230-area.js |
| revFailed | 15054 | 6 | — | 0230-area.js |
| revLit | 15060 | 1 | — | 0230-area.js |
| revTo3d | 15061 | 25 | — | 0230-area.js |
| revHint | 15088 | 13 | — | 0230-area.js |
| revReady | 15103 | 7 | — | 0230-area.js |
| buildShapes | 15114 | 27 | — | 0230-area.js |
| buildShapes2d | 15141 | 1 | — | 0230-area.js |
| drawShape2d | 15144 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15156 | 23 | — | 0230-area.js |
| areaG | 15179 | 1 | — | 0230-area.js |
| areaTyped | 15183 | 1 | — | 0230-area.js |
| areaPairChanged | 15184 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15256 | 16 | — | 0230-area.js |
| findCrossings | 15276 | 35 | — | 0230-area.js |
| crossingsOver | 15314 | 12 | — | 0230-area.js |
| niceNumber | 15328 | 14 | — | 0230-area.js |
| short | 15342 | 1 | — | 0230-area.js |
| numberPart | 15344 | 4 | — | 0230-area.js |
| splitRoots | 15349 | 8 | — | 0230-area.js |
| computeArea | 15360 | 11 | — | 0230-area.js |
| areaNotDrawn | 15372 | 10 | — | 0230-area.js |
| areaKey | 15383 | 4 | — | 0230-area.js |
| showAreaMode | 15387 | 7 | — | 0230-area.js |
| setAreaMode | 15394 | 11 | — | 0230-area.js |
| revealArea | 15406 | 9 | — | 0230-area.js |
| computeAreaOnly | 15416 | 75 | — | 0230-area.js |
| seriesY | 15493 | 11 | — | 0230-area.js |
| drawArea | 15504 | 88 | — | 0230-area.js |
| fmtK | 15593 | 5 | — | 0230-area.js |
| revState | 15599 | 4 | — | 0230-area.js |
| revUndoable | 15603 | 12 | — | 0230-area.js |
| revRestore | 15615 | 7 | — | 0230-area.js |
| revOpen | 15623 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15642 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15643 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15645 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15650 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15662 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15665 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15680 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15714 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15721 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15729 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15750 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15760 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15764 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15819 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15821 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15959 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15986 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16069 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16213 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16245 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16258 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16274 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16275 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16277 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16289 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16302 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16309 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16313 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16324 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16530 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16547 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16712 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16730 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16733 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16757 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16777 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16784 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16809 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16822 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16888 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17001 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17036 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17049 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17079 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17101 | 1 | — | 0260-volume.js |
| shapeTo3d | 17103 | 7 | — | 0260-volume.js |
| buildVolume3d | 17110 | 143 | — | 0260-volume.js |
| volumeAuto | 17255 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17267 | 6 | — | 0260-volume.js |
| drawSphere | 17275 | 26 | — | 0260-volume.js |
| clearVolume | 17302 | 8 | — | 0260-volume.js |
| setVolumeShade | 17312 | 15 | — | 0260-volume.js |
| solidNow | 17335 | 7 | — | 0260-volume.js |
| showSolidValues | 17342 | 17 | — | 0260-volume.js |
| solidRefresh | 17360 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17365 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17372 | 30 | — | 0260-volume.js |
| volumeSetup | 17403 | 10 | — | 0260-volume.js |
| realRegion | 17423 | 10 | — | 0260-volume.js |
| findRealRegion | 17433 | 58 | — | 0260-volume.js |
| signChanges | 17492 | 9 | — | 0260-volume.js |
| polar | 17501 | 1 | — | 0260-volume.js |
| regionExpr | 17504 | 6 | — | 0260-volume.js |
| regionNumeric | 17512 | 10 | — | 0260-volume.js |
| regionDigits | 17523 | 1 | — | 0260-volume.js |
| regionExact | 17529 | 1 | — | 0260-volume.js |
| regionIntegral | 17532 | 9 | — | 0260-volume.js |
| aboutValue | 17542 | 1 | — | 0260-volume.js |
| computeVolume | 17545 | 32 | — | 0260-volume.js |
| encOffer | 17580 | 9 | — | 0260-volume.js |
| computeSurface | 17591 | 64 | — | 0260-volume.js |
| encD | 17678 | 1 | — | 0260-volume.js |
| encGrid | 17680 | 5 | — | 0260-volume.js |
| encParts | 17686 | 22 | — | 0260-volume.js |
| encEdge | 17710 | 14 | — | 0260-volume.js |
| nearSimples | 17725 | 12 | — | 0260-volume.js |
| nearSimple | 17737 | 1 | — | 0260-volume.js |
| shiftSq | 17739 | 1 | — | 0260-volume.js |
| encValues | 17741 | 1 | — | 0260-volume.js |
| encRound | 17743 | 39 | — | 0260-volume.js |
| encRect | 17784 | 33 | — | 0260-volume.js |
| encSum | 17819 | 28 | — | 0260-volume.js |
| encNumeric | 17849 | 6 | — | 0260-volume.js |
| encText | 17856 | 12 | — | 0260-volume.js |
| encExpr | 17870 | 13 | — | 0260-volume.js |
| encIntegral | 17885 | 20 | — | 0260-volume.js |
| encRegion | 17908 | 34 | — | 0260-volume.js |
| computeEnclosed | 17943 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18033 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18034 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18047 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18059 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18080 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18082 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18182 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18255 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18272 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18272 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18274 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18281 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18296 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18304 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18310 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18344 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18354 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18366 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18450 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18456 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18465 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18537 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18539 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18548 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18573 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18604 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18670 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18690 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18703 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18714 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18715 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18721 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18771 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18772 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18778 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18802 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18811 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18842 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18849 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18852 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18859 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18877 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18881 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18905 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18912 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18917 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18918 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19102 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19115 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19165 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19173 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19189 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19223 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19241 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19242 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19249 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19255 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19267 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19272 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19287 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19306 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19327 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19377 | 10 | — | 0290-3d-plot-1.js |
| labText | 19388 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19391 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19392 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19403 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19418 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19423 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19442 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19457 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19486 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19488 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19490 | 1 | — | 0290-3d-plot-1.js |
| digits | 19492 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19502 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19506 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19513 | 29 | — | 0290-3d-plot-1.js |
| digText | 19543 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19552 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19554 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19556 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19560 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19572 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19652 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19661 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19677 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19684 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19857 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19884 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19913 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19934 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19946 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19959 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19972 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20030 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20033 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20062 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20140 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20171 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20212 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20257 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20264 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20270 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20279 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20284 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20290 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20291 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20292 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20296 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20297 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20298 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20306 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20358 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20382 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20439 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20469 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20500 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20524 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20531 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20586 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20593 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20804 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20823 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20866 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20869 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20870 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20872 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20876 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20882 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20997 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21046 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21066 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21201 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21214 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21271 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21392 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21557 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21600 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21800 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21821 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21823 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21834 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21853 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21884 | 1 | — | 0310-3d-plot-3.js |
| pp | 21886 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21889 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21896 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21906 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21913 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21951 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21991 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21999 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22006 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22036 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22038 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22045 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22062 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22076 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22151 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22266 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22336 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22365 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22418 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22443 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22502 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22514 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22766 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22770 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23553 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23566 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23587 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23618 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23838 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23839 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23841 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23850 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23853 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23856 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23857 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23863 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23874 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23875 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23888 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23921 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23935 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23955 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23978 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24002 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24023 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24038 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24058 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24084 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24094 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24118 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24131 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24157 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24694 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24700 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24702 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24721 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24779 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24783 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24789 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24797 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24809 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25013 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25016 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25019 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25020 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25021 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25047 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25054 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25066 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25075 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25095 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25118 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25124 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25128 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25147 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25185 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25229 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25263 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25265 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25266 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25272 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25274 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25286 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25299 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25311 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25322 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25341 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25354 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25376 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25383 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25395 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25400 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25445 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25473 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25488 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25525 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25593 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25813 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25838 | 14 | — | 0380-user-definitions.js |
| noteNames | 25853 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25872 | 8 | — | 0380-user-definitions.js |
| noArgument | 25881 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25882 | 27 | — | 0380-user-definitions.js |
| renameDef | 25913 | 9 | — | 0380-user-definitions.js |
| defsNow | 25923 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25929 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25945 | 1 | — | 0380-user-definitions.js |
| openDefs | 25946 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26090 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26098 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26117 | 9 | — | 0390-exchange-rates.js |
| openRates | 26126 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26160 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26170 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26171 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26180 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26191 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26201 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26245 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26266 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26278 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26291 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26304 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26305 | 28 | — | 0400-history-search-selection.js |
| selKey | 26338 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26339 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26363 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26388 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26396 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26425 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26433 | 12 | — | 0400-history-search-selection.js |
| selMore | 26445 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26518 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26523 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26535 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26536 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26552 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26561 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26586 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26611 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26625 | 7 | — | 0410-memory-keys.js |
| showMemory | 26632 | 9 | — | 0410-memory-keys.js |
| memOp | 26647 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26664 | 3 | — | 0410-memory-keys.js |
| memAdd | 26667 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26726 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26731 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26748 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26758 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26764 | 5 | — | 0420-what-is-new.js |
| closeNews | 26771 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26772 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26823 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26846 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26847 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26850 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26861 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26863 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26892 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26902 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26907 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26916 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26966 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26968 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26984 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26993 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27002 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27020 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27042 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27060 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27069 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27086 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27089 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27095 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27104 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27114 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27125 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27149 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27170 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27171 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27185 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27191 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27197 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27212 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27316 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27323 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27351 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27357 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27366 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27373 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27380 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27382 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27388 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27393 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27398 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27399 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27400 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27409 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27414 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27425 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27432 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27456 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27459 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27476 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27507 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27514 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27517 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27520 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27524 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27535 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27554 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27773 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27791 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27793 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27801 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27804 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27813 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27820 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27827 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27855 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27856 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27860 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27872 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27886 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27948 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27981 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28069 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28082 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28115 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28179 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28181 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28219 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28250 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28272 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28331 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28341 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28351 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28449 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28523 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28572 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28646 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28686 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28692 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28750 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28757 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28759 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28779 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28780 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28781 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28787 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28833 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28848 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28852 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28858 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28864 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28910 | 1 | — | 0450-conversion.js |
| fuelFrom | 28911 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28914 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28933 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28935 | 5 | — | 0460-statistics-1.js |
| statNum | 28941 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28956 | 5 | — | 0460-statistics-1.js |
| statVal | 28965 | 4 | — | 0460-statistics-1.js |
| statPlain | 28977 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28988 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29000 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29012 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29025 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29032 | 4 | — | 0460-statistics-1.js |
| statMedian | 29042 | 1 | — | 0460-statistics-1.js |
| statSum | 29046 | 5 | — | 0460-statistics-1.js |
| statOne | 29052 | 17 | — | 0460-statistics-1.js |
| allSame | 29072 | 1 | — | 0460-statistics-1.js |
| statLine | 29075 | 17 | — | 0460-statistics-1.js |
| statR2 | 29094 | 10 | — | 0460-statistics-1.js |
| statModels | 29105 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29224 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29237 | 20 | — | 0460-statistics-1.js |
| slipKey | 29285 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29287 | 155 | — | 0460-statistics-1.js |
| importDecode | 29457 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29474 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29495 | 7 | — | 0460-statistics-1.js |
| importParse | 29503 | 33 | — | 0460-statistics-1.js |
| importFailText | 29536 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29547 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29562 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29637 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29661 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29667 | 2 | — | 0460-statistics-1.js |
| noteWord | 29671 | 1 | — | 0460-statistics-1.js |
| noteUses | 29673 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29687 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30361 | 9 | — | 0460-statistics-1.js |
| DISTS | 30371 | 7 | — | 0460-statistics-1.js |
| distCheck | 30380 | 7 | — | 0460-statistics-1.js |
| distPdf | 30388 | 14 | — | 0460-statistics-1.js |
| distMoments | 30423 | 7 | — | 0470-statistics-2.js |
| distRange | 30430 | 8 | — | 0470-statistics-2.js |
| distExpr | 30444 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30461 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30504 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30532 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30548 | 8 | — | 0470-statistics-2.js |
| tickNum | 30556 | 1 | — | 0470-statistics-2.js |
| binStep | 30560 | 10 | — | 0470-statistics-2.js |
| statPoly | 30571 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30592 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30594 | 1 | — | 0470-statistics-2.js |
| statsNow | 30600 | 1 | — | 0470-statistics-2.js |
| statsWith | 30607 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30619 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30642 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30656 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31394 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31781 | 1 | — | 0480-tools-1.js |
| toolMatches | 31782 | 6 | — | 0480-tools-1.js |
| toolTexts | 31793 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31806 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31815 | 4 | — | 0480-tools-1.js |
| toolMoment | 31824 | 1 | — | 0480-tools-1.js |
| toolCopy | 31825 | 1 | — | 0480-tools-1.js |
| toolKeep | 31826 | 1 | — | 0480-tools-1.js |
| toolMemo | 31828 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31829 | 1 | — | 0480-tools-1.js |
| itApi | 31830 | 8 | — | 0480-tools-1.js |
| loadCAD | 31839 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31845 | 4 | — | 0480-tools-1.js |
| cadApi | 31849 | 12 | — | 0480-tools-1.js |
| openCAD | 31861 | 4 | — | 0480-tools-1.js |
| pickCad | 31867 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31892 | 8 | — | 0480-tools-1.js |
| cadArrived | 31900 | 26 | — | 0480-tools-1.js |
| loadAR | 31927 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31930 | 4 | — | 0480-tools-1.js |
| arApi | 31936 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31943 | 3 | — | 0480-tools-1.js |
| loadTech | 31949 | 4 | — | 0480-tools-1.js |
| jsonOf | 31953 | 1 | — | 0480-tools-1.js |
| techApi | 31954 | 23 | — | 0480-tools-1.js |
| openTech | 31977 | 3 | — | 0480-tools-1.js |
| addToolLine | 31982 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31996 | 1 | — | 0480-tools-1.js |
| itKindOf | 32001 | 15 | — | 0480-tools-1.js |
| itWork | 32016 | 4 | — | 0480-tools-1.js |
| itPreview | 32021 | 8 | — | 0480-tools-1.js |
| itCommit | 32030 | 8 | — | 0480-tools-1.js |
| updateItBand | 32041 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32057 | 3 | — | 0480-tools-1.js |
| useTool | 32060 | 11 | — | 0480-tools-1.js |
| toolRow | 32071 | 5 | — | 0480-tools-1.js |
| openTools | 32076 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32142 | 2 | — | 0480-tools-1.js |
| PV | 32145 | 23 | — | 0480-tools-1.js |
| PHYS | 32170 | 144 | — | 0480-tools-1.js |
| sigDigits | 32315 | 8 | — | 0480-tools-1.js |
| sigRound | 32325 | 13 | — | 0480-tools-1.js |
| unitShow | 32339 | 1 | — | 0480-tools-1.js |
| supNum | 32340 | 1 | — | 0480-tools-1.js |
| unitDim | 32343 | 8 | — | 0480-tools-1.js |
| physValue | 32353 | 15 | — | 0480-tools-1.js |
| physParse | 32369 | 6 | — | 0480-tools-1.js |
| physSolve | 32376 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32417 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32618 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32619 | 1 | — | 0480-tools-1.js |
| prRng | 32622 | 5 | — | 0480-tools-1.js |
| prGcd | 32627 | 1 | — | 0480-tools-1.js |
| prQ | 32628 | 1 | — | 0480-tools-1.js |
| prQtext | 32629 | 1 | — | 0480-tools-1.js |
| prPoly | 32632 | 9 | — | 0480-tools-1.js |
| prMake | 32642 | 75 | — | 0480-tools-1.js |
| prSteps | 32718 | 1 | — | 0480-tools-1.js |
| prAsk | 32719 | 6 | — | 0480-tools-1.js |
| prAnswer | 32726 | 8 | — | 0480-tools-1.js |
| prParts | 32735 | 7 | — | 0480-tools-1.js |
| prJudge | 32743 | 23 | — | 0480-tools-1.js |
| prHint | 32767 | 11 | — | 0480-tools-1.js |
| prRedo | 32778 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32779 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32780 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32784 | 2 | — | 0480-tools-1.js |
| prIsIT | 32786 | 1 | — | 0480-tools-1.js |
| prSub | 32787 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32788 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32789 | 76 | — | 0480-tools-1.js |
| prAskIT | 32865 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32891 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32903 | 18 | — | 0480-tools-1.js |
| prHintIT | 32922 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32950 | 32 | — | 0480-tools-1.js |
| itGoName | 33098 | 6 | — | 0490-tools-2.js |
| itGo | 33104 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33109 | 23 | — | 0490-tools-2.js |
| openITIndex | 33132 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33146 | 13 | — | 0490-tools-2.js |
| prPrint | 33159 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33169 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33279 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33363 | 1 | — | 0490-tools-2.js |
| cardOf | 33372 | 1 | — | 0490-tools-2.js |
| levelName | 33373 | 1 | — | 0490-tools-2.js |
| openLearn | 33374 | 30 | — | 0490-tools-2.js |
| cardGraph | 33405 | 34 | — | 0490-tools-2.js |
| cardExample | 33443 | 18 | — | 0490-tools-2.js |
| cardSection | 33461 | 1 | — | 0490-tools-2.js |
| symLearned | 33478 | 1 | — | 0490-tools-2.js |
| symDictInto | 33479 | 26 | — | 0490-tools-2.js |
| symExample | 33509 | 7 | — | 0490-tools-2.js |
| symSlider | 33517 | 25 | — | 0490-tools-2.js |
| openSymCard | 33543 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33570 | 33 | — | 0490-tools-2.js |
| openCard | 33604 | 34 | — | 0490-tools-2.js |
| autoArgs | 33639 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33649 | 27 | — | 0490-tools-2.js |
| keyWhere | 33680 | 8 | — | 0490-tools-2.js |
| howShown | 33688 | 1 | — | 0490-tools-2.js |
| howGo | 33689 | 1 | — | 0490-tools-2.js |
| howRow | 33690 | 9 | — | 0490-tools-2.js |
| cardForLine | 33700 | 24 | — | 0490-tools-2.js |
| cardKeys | 33725 | 1 | — | 0490-tools-2.js |
| cardHow | 33730 | 7 | — | 0490-tools-2.js |
| lsE | 33738 | 1 | — | 0490-tools-2.js |
| lsS | 33739 | 1 | — | 0490-tools-2.js |
| ownText | 33741 | 1 | — | 0490-tools-2.js |
| lessonFill | 33752 | 10 | — | 0490-tools-2.js |
| prHow | 33764 | 1 | — | 0490-tools-2.js |
| unitSheet | 33767 | 10 | — | 0490-tools-2.js |
| newestLine | 33780 | 1 | — | 0490-tools-2.js |
| openToolId | 33781 | 1 | — | 0490-tools-2.js |
| open3dTry | 33782 | 7 | — | 0490-tools-2.js |
| needLine | 33789 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33790 | 36 | — | 0490-tools-2.js |
| openAppCard | 33826 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33845 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33850 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33858 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33870 | 8 | — | 0500-lists.js |
| openLists | 33878 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33888 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33955 | 2 | — | 0510-result-actions.js |
| copyActs | 33957 | 1 | — | 0510-result-actions.js |
| valueSheet | 33958 | 6 | — | 0510-result-actions.js |
| resultSheet | 33972 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33985 | 7 | — | 0510-result-actions.js |
| keepResult | 33999 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34172 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34377 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34414 | 11 | — | 0520-settings.js |
| fitBar | 34431 | 8 | — | 0520-settings.js |
| fitEntry | 34453 | 12 | — | 0520-settings.js |
| fieldInSight | 34466 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34476 | 10 | — | 0520-settings.js |
| precisionSheet | 34487 | 14 | — | 0520-settings.js |
| cycle | 34501 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34527 | 5 | — | 0530-about.js |
| shareApp | 34533 | 6 | — | 0530-about.js |
| sendFeedback | 34541 | 9 | — | 0530-about.js |
| openAbout | 34550 | 51 | — | 0530-about.js |
| loadLicenses | 34602 | 10 | — | 0530-about.js |
| openLicenses | 34612 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34642 | 1 | — | 0540-pro.js |
| proPrompt | 34648 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34685 | 5 | — | 0540-pro.js |
| openTerms | 34693 | 1 | — | 0540-pro.js |
| cautionLine | 34699 | 4 | — | 0540-pro.js |
| joinSentences | 34704 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34709 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34721 | 1 | — | 0540-pro.js |
| PRO_LINE | 34723 | 24 | — | 0540-pro.js |
| PRO_INFO | 34748 | 32 | — | 0540-pro.js |
| proFeatures | 34784 | 7 | — | 0540-pro.js |
| proIco | 34814 | 6 | — | 0540-pro.js |
| freeFeatures | 34821 | 6 | — | 0540-pro.js |
| openPro | 34827 | 7 | — | 0540-pro.js |
| proStrip | 34838 | 18 | — | 0540-pro.js |
| fillPro | 34856 | 78 | — | 0540-pro.js |
| buyPro | 34934 | 4 | — | 0540-pro.js |
| restorePro | 34938 | 5 | — | 0540-pro.js |
| proChanged | 34944 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34960 | 30 | — | 0550-export.js |
| plainNumber | 34995 | 4 | — | 0550-export.js |
| clearHistImport | 35007 | 4 | histImport | 0550-export.js |
| importHistory | 35011 | 6 | histImport | 0550-export.js |
| csvContext | 35032 | 6 | — | 0550-export.js |
| readContext | 35038 | 13 | — | 0550-export.js |
| mapSnapshot | 35051 | 1 | — | 0550-export.js |
| fitFormOk | 35056 | 1 | — | 0550-export.js |
| histArith | 35057 | 1 | — | 0550-export.js |
| histValueOk | 35058 | 1 | — | 0550-export.js |
| saysExact | 35061 | 1 | — | 0550-export.js |
| keptValueOk | 35062 | 1 | — | 0550-export.js |
| histDec | 35070 | 1 | — | 0550-export.js |
| histKindCell | 35078 | 1 | — | 0550-export.js |
| histValueCell | 35085 | 1 | — | 0550-export.js |
| histSolFits | 35088 | 9 | — | 0550-export.js |
| histValueFits | 35100 | 21 | — | 0550-export.js |
| histToolFromFile | 35125 | 15 | — | 0550-export.js |
| withZeros | 35142 | 1 | — | 0550-export.js |
| histKeyExpr | 35143 | 1 | — | 0550-export.js |
| histFromComma | 35145 | 7 | — | 0550-export.js |
| histFromFile | 35156 | 6 | — | 0550-export.js |
| histExprFromFile | 35165 | 4 | — | 0550-export.js |
| histMinute | 35171 | 1 | — | 0550-export.js |
| histFileSame | 35184 | 23 | — | 0550-export.js |
| histAnswerKey | 35210 | 6 | — | 0550-export.js |
| histSameLine | 35219 | 2 | — | 0550-export.js |
| renumberRead | 35225 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35240 | 6 | — | 0550-export.js |
| parseHistoryFile | 35247 | 91 | — | 0550-export.js |
| histCsvKey | 35363 | 1 | — | 0550-export.js |
| readHistoryFile | 35372 | 85 | histPinned | 0550-export.js |
| historyFileText | 35461 | 1 | — | 0550-export.js |
| exportHistory | 35464 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35495 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35500 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35508 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35518 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35524 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35533 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35551 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35581 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35604 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35611 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35646 | 7 | — | 0570-back-pause.js |
| resetKeys | 35657 | 5 | — | 0570-back-pause.js |
| resetSheet | 35662 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35687 | 12 | — | 0570-back-pause.js |
| undoReady | 35701 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35705 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35707 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35710 | 7 | — | 0570-back-pause.js |
| resetAll | 35717 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35747 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35756 | 23 | — | 0570-back-pause.js |
| defsOf | 35779 | 1 | — | 0570-back-pause.js |
| namesGone | 35781 | 10 | — | 0570-back-pause.js |
| putBackLater | 35794 | 7 | — | 0570-back-pause.js |
| lostSheet | 35803 | 10 | — | 0570-back-pause.js |
| resetUndo | 35813 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35874 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35883 | 4 | — | 0570-back-pause.js |
| plainObj | 35887 | 1 | — | 0570-back-pause.js |
| keptInner | 35889 | 1 | — | 0570-back-pause.js |
| nameOk | 35891 | 1 | — | 0570-back-pause.js |
| textOk | 35892 | 1 | — | 0570-back-pause.js |
| defVarOk | 35893 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35894 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35897 | 2 | — | 0570-back-pause.js |
| backupValue | 35900 | 57 | — | 0570-back-pause.js |
| backupCheck | 35960 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36009 | 4 | — | 0570-back-pause.js |
| utf8Size | 36034 | 10 | — | 0570-back-pause.js |
| megabytes | 36044 | 1 | — | 0570-back-pause.js |
| groupedInt | 36045 | 1 | — | 0570-back-pause.js |
| backupOver | 36047 | 35 | — | 0570-back-pause.js |
| backupData | 36083 | 24 | — | 0570-back-pause.js |
| backupExport | 36107 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36144 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36158 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36176 | 13 | — | 0570-back-pause.js |
| backupArrived | 36190 | 7 | — | 0570-back-pause.js |
| backupSheet | 36198 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36228 | 1 | — | 0570-back-pause.js |
| defineEach | 36230 | 12 | — | 0570-back-pause.js |
| backupApply | 36242 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36293 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36294 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36327 | 3 | — | 0580-boot.js |
| activeSkin | 36330 | 1 | — | 0580-boot.js |
| skinFace | 36332 | 6 | — | 0580-boot.js |
| openSettingAt | 36339 | 8 | — | 0580-boot.js |
| openThemes | 36348 | 5 | — | 0580-boot.js |
| closeSkinTip | 36358 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36359 | 21 | skinTip | 0580-boot.js |
| tellBars | 36383 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36393 | 7 | — | 0580-boot.js |
| addKeyHint | 36401 | 4 | — | 0580-boot.js |
| syncKeyHints | 36405 | 6 | — | 0580-boot.js |
| fitKeyHints | 36413 | 13 | — | 0580-boot.js |
| applyTheme | 36427 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36458 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36482 | 20 | — | 0580-boot.js |
| chooseLanguage | 36505 | 5 | — | 0580-boot.js |
| langAutoLabel | 36511 | 5 | — | 0580-boot.js |
| langAutoNote | 36516 | 1 | — | 0580-boot.js |
| setLanguage | 36517 | 25 | — | 0580-boot.js |
| boot | 36566 | 28 | — | 0580-boot.js |
| startupMark | 36599 | 8 | — | 0580-boot.js |
| startEngine | 36607 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
