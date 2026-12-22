# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,407、ページの関数の一番上の関数 1,590、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22637 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30437 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29469 | 668 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24022 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22381 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5129 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27328 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25448 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33904 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16193 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13310 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21467 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24666 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32170 | 193 | tools | 0480-tools-1.js |
| openWhole | 8790 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18786 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20460 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19551 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16416 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21259 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31174 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 29069 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11096 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25757 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31928 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16981 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15938 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15692 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13987 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20933 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11258 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1559 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2550 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27561 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1433 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10530 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1566 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2056 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2291 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25930 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7927 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2515 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26058 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29342 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1563 | 46 | 2 | keepLine, releaseKept |
| histSel | 1541 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1568 | 7 | 2 | liveCell, liveCellOff |
| page | 1850 | 7 | 2 | setPage, settingsChanged |
| sugData | 12169 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36035 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1541 | 4 | 2 | closeNews, showNews |
| memory | 1543 | 4 | 2 | memAdd, memOp |
| fromBand | 1569 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5106 | 3 | 2 | commit, commitWork |
| stopping | 5106 | 3 | 2 | commit, commitWork |
| skinTip | 36100 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1541 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1568 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1639 | 2 | 2 | autoFold, foldKeys |
| refitT | 666 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 747 | 1 | 2 | openSettings, saveSettings |
| livePending | 1567 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5106 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11629 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12169 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34724 | 1 | 2 | clearHistImport, importHistory |
| S | 715 | 79 | 1 | openSettings |
| NF | 786 | 45 | 1 | applyNumFmt |
| commaMode | 786 | 35 | 1 | applyNumFmt |
| engineReady | 3118 | 11 | 1 | startEngine |
| ansNos | 1450 | 8 | 1 | setAnsNos |
| PRO | 1009 | 6 | 1 | proChanged |
| keysFolded | 2100 | 6 | 1 | foldKeys |
| dualKeys | 2056 | 5 | 1 | applyDualKeys |
| histTouching | 1582 | 4 | 1 | histTouchEnd |
| rpnKeys | 2009 | 4 | 1 | buildKeypad |
| digitsSeen | 26773 | 4 | 1 | digitsMark |
| histReveal | 1572 | 3 | 1 | revealHistLine |
| pinch | 1699 | 3 | 1 | bindPinch |
| engineName | 34237 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1567 | 2 | 1 | showPreview |
| progEl | 2228 | 2 | 1 | progBand |
| previewTimer | 3118 | 2 | 1 | exprChanged |
| busyTimer | 5106 | 2 | 1 | commitWork |
| flashTimer | 5400 | 2 | 1 | flashRecorded |
| heldTimer | 358 | 1 | 1 | heldNote |
| fitScales | 666 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 328 | 1 | — | 0020-helpers.js |
| trf | 331 | 1 | — | 0020-helpers.js |
| debounce | 336 | 1 | — | 0020-helpers.js |
| vibrate | 337 | 1 | — | 0020-helpers.js |
| own | 341 | 1 | — | 0020-helpers.js |
| toast | 346 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 359 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 364 | 4 | — | 0020-helpers.js |
| copyText | 370 | 4 | — | 0020-helpers.js |
| openUrl | 374 | 4 | — | 0020-helpers.js |
| manualLang | 388 | 1 | — | 0020-helpers.js |
| manualUrl | 389 | 1 | — | 0020-helpers.js |
| manualPdf | 390 | 1 | — | 0020-helpers.js |
| loadManual | 391 | 11 | — | 0020-helpers.js |
| openManualWeb | 403 | 4 | — | 0020-helpers.js |
| openManual | 408 | 13 | — | 0020-helpers.js |
| renderManual | 421 | 32 | — | 0020-helpers.js |
| manualGo | 453 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 522 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 644 | 1 | — | 0040-settings.js |
| clampText | 645 | 1 | — | 0040-settings.js |
| textFactor | 646 | 1 | — | 0040-settings.js |
| textScale | 647 | 1 | — | 0040-settings.js |
| histScale | 648 | 1 | — | 0040-settings.js |
| wrapMode | 656 | 1 | — | 0040-settings.js |
| wrapChars | 657 | 1 | — | 0040-settings.js |
| applyWrap | 658 | 5 | — | 0040-settings.js |
| applyTextSize | 667 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 683 | 5 | refitT | 0040-settings.js |
| setTextFactor | 690 | 8 | — | 0040-settings.js |
| saveSettings | 748 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 768 | 4 | — | 0050-number-format.js |
| localeFormat | 775 | 11 | — | 0050-number-format.js |
| groupLike | 793 | 14 | — | 0050-number-format.js |
| applyNumFmt | 808 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 830 | 13 | — | 0050-number-format.js |
| isDigit | 843 | 1 | — | 0050-number-format.js |
| ungroupDots | 849 | 4 | — | 0050-number-format.js |
| toInternal | 853 | 10 | — | 0050-number-format.js |
| toDisplay | 864 | 8 | — | 0050-number-format.js |
| mathSource | 888 | 13 | — | 0050-number-format.js |
| commaMath | 902 | 17 | — | 0050-number-format.js |
| decSign | 920 | 1 | — | 0050-number-format.js |
| digitSpaces | 932 | 21 | — | 0050-number-format.js |
| groupedRun | 956 | 11 | — | 0050-number-format.js |
| formatProblem | 968 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1010 | 8 | — | 0060-pro.js |
| proOffered | 1018 | 1 | — | 0060-pro.js |
| hasPro | 1019 | 1 | — | 0060-pro.js |
| proGate | 1090 | 6 | — | 0060-pro.js |
| maxPrecision | 1096 | 1 | — | 0060-pro.js |
| try3dLeft | 1106 | 4 | — | 0060-pro.js |
| can3d | 1110 | 1 | — | 0060-pro.js |
| may3d | 1112 | 1 | — | 0060-pro.js |
| open3dOk | 1114 | 6 | — | 0060-pro.js |
| startTry3d | 1120 | 6 | — | 0060-pro.js |
| endTry3d | 1127 | 7 | — | 0060-pro.js |
| showTry3d | 1134 | 1 | — | 0060-pro.js |
| trycadLeft | 1139 | 1 | — | 0060-pro.js |
| trycadMark | 1143 | 1 | — | 0060-pro.js |
| trycadWasOn | 1144 | 1 | — | 0060-pro.js |
| cadOk | 1145 | 12 | — | 0060-pro.js |
| endTrycad | 1157 | 6 | — | 0060-pro.js |
| left3d | 1165 | 6 | — | 0060-pro.js |
| reviewApi | 1195 | 4 | — | 0060-pro.js |
| reviewRec | 1199 | 1 | — | 0060-pro.js |
| installTime | 1207 | 6 | — | 0060-pro.js |
| reviewWhy | 1214 | 22 | — | 0060-pro.js |
| reviewMoment | 1237 | 6 | — | 0060-pro.js |
| askReview | 1243 | 6 | — | 0060-pro.js |
| reviewNote | 1249 | 1 | — | 0060-pro.js |
| noteUse | 1255 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1260 | 9 | — | 0060-pro.js |
| reviewDone | 1270 | 7 | — | 0060-pro.js |
| decimalsOnly | 1284 | 1 | — | 0060-pro.js |
| optsFor | 1285 | 4 | — | 0060-pro.js |
| addNotes | 1292 | 4 | — | 0060-pro.js |
| exactBeside | 1299 | 4 | — | 0060-pro.js |
| plainerForms | 1303 | 16 | — | 0060-pro.js |
| engineOpts | 1319 | 7 | — | 0060-pro.js |
| timeLimit | 1340 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1358 | 14 | — | 0070-history.js |
| histLineCheck | 1398 | 16 | — | 0070-history.js |
| validAnsNo | 1414 | 1 | — | 0070-history.js |
| histNoOf | 1432 | 1 | — | 0070-history.js |
| numberLines | 1435 | 6 | histNo | 0070-history.js |
| ansSkip | 1449 | 1 | — | 0070-history.js |
| setAnsNos | 1458 | 4 | ansNos | 0070-history.js |
| ansOf | 1464 | 13 | — | 0070-history.js |
| ansFollowHistory | 1479 | 12 | — | 0070-history.js |
| ansNowIndex | 1492 | 6 | — | 0070-history.js |
| toAsk | 1513 | 1 | — | 0070-history.js |
| askUses | 1514 | 16 | — | 0070-history.js |
| saveHistoryNow | 1531 | 1 | — | 0070-history.js |
| trimHistory | 1534 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1593 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1599 | 1 | — | 0080-elements-1.js |
| histUser | 1600 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1601 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1627 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1642 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1653 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1675 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1681 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1700 | 1 | — | 0080-elements-1.js |
| pinchApply | 1703 | 9 | — | 0080-elements-1.js |
| freezeLong | 1716 | 9 | — | 0080-elements-1.js |
| thawLong | 1725 | 1 | — | 0080-elements-1.js |
| bindPinch | 1726 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1836 | 1 | — | 0080-elements-1.js |
| makeKey | 1875 | 44 | — | 0080-elements-1.js |
| bindPress | 1922 | 26 | — | 0080-elements-1.js |
| openVarPop | 1951 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1965 | 1 | — | 0080-elements-1.js |
| symPage | 1969 | 23 | — | 0080-elements-1.js |
| symFields | 1993 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2010 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2058 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2081 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2082 | 12 | — | 0080-elements-1.js |
| foldKeys | 2101 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2117 | 35 | — | 0080-elements-1.js |
| setPage | 2152 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2165 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2178 | 9 | — | 0080-elements-1.js |
| progOn | 2198 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2199 | 4 | — | 0080-elements-1.js |
| progType | 2204 | 7 | — | 0080-elements-1.js |
| progInt | 2212 | 5 | — | 0080-elements-1.js |
| progParts | 2217 | 11 | — | 0080-elements-1.js |
| progBand | 2229 | 10 | progEl | 0080-elements-1.js |
| progSave | 2239 | 1 | — | 0080-elements-1.js |
| rpnClean | 2255 | 9 | — | 0080-elements-1.js |
| rpnItem | 2265 | 8 | — | 0080-elements-1.js |
| rpnLine | 2274 | 1 | — | 0080-elements-1.js |
| rpnFill | 2276 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2283 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2290 | 1 | — | 0080-elements-1.js |
| rpnSave | 2292 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2293 | 1 | — | 0080-elements-1.js |
| rpnKey | 2297 | 7 | — | 0080-elements-1.js |
| rpnArg | 2307 | 14 | — | 0080-elements-1.js |
| rpnWork | 2324 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2334 | 1 | — | 0080-elements-1.js |
| rpnTake | 2335 | 15 | — | 0080-elements-1.js |
| rpnOp | 2350 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2375 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2386 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2397 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2403 | 7 | — | 0080-elements-1.js |
| rpnShown | 2414 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2427 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2458 | 6 | — | 0080-elements-1.js |
| progRefresh | 2465 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2470 | 37 | — | 0080-elements-1.js |
| offerUndo | 2516 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2521 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2539 | 8 | — | 0080-elements-1.js |
| tgt | 2551 | 1 | — | 0080-elements-1.js |
| targetChanged | 2552 | 1 | — | 0080-elements-1.js |
| boxSelected | 2554 | 1 | — | 0080-elements-1.js |
| insert | 2555 | 32 | — | 0080-elements-1.js |
| naturalKey | 2592 | 17 | — | 0080-elements-1.js |
| naturalMove | 2611 | 11 | — | 0080-elements-1.js |
| mlOn | 2629 | 1 | — | 0080-elements-1.js |
| mlLoad | 2630 | 10 | — | 0080-elements-1.js |
| mlSetup | 2641 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2670 | 1 | — | 0080-elements-1.js |
| mlFromField | 2673 | 12 | — | 0080-elements-1.js |
| mlChanged | 2686 | 12 | — | 0080-elements-1.js |
| mlTidy | 2701 | 5 | — | 0080-elements-1.js |
| mlWords | 2707 | 5 | — | 0080-elements-1.js |
| mlTeX | 2717 | 15 | — | 0080-elements-1.js |
| mlInsert | 2733 | 11 | — | 0080-elements-1.js |
| mlAction | 2745 | 9 | — | 0080-elements-1.js |
| action | 2754 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2844 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2962 | 14 | — | 0080-elements-1.js |
| autosize | 2976 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2998 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3005 | 15 | — | 0080-elements-1.js |
| revealX | 3020 | 15 | — | 0080-elements-1.js |
| focusExpr | 3035 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3053 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3085 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3101 | 7 | — | 0090-elements-2.js |
| normalizeField | 3108 | 7 | — | 0090-elements-2.js |
| noteField | 3125 | 9 | — | 0090-elements-2.js |
| stepField | 3134 | 13 | — | 0090-elements-2.js |
| syncTyping | 3149 | 1 | — | 0090-elements-2.js |
| exprChanged | 3150 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3171 | 1 | — | 0090-elements-2.js |
| updateMathView | 3175 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3205 | 8 | — | 0090-elements-2.js |
| mathMarks | 3216 | 9 | — | 0090-elements-2.js |
| naturalSource | 3228 | 8 | — | 0090-elements-2.js |
| revealAt | 3236 | 10 | — | 0090-elements-2.js |
| revealIn | 3247 | 5 | — | 0090-elements-2.js |
| inputNotes | 3285 | 86 | — | 0090-elements-2.js |
| withNotes | 3372 | 10 | — | 0090-elements-2.js |
| previewFor | 3384 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3411 | 9 | — | 0090-elements-2.js |
| previewRefs | 3423 | 9 | — | 0090-elements-2.js |
| runPreview | 3432 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3468 | 16 | — | 0090-elements-2.js |
| shownText | 3485 | 6 | — | 0090-elements-2.js |
| displayResult | 3491 | 6 | — | 0090-elements-2.js |
| copyResultText | 3499 | 5 | — | 0090-elements-2.js |
| latexOf | 3507 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3541 | 20 | — | 0090-elements-2.js |
| ungroupText | 3563 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3569 | 4 | — | 0090-elements-2.js |
| resultText | 3573 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3584 | 40 | — | 0090-elements-2.js |
| supText | 3637 | 1 | — | 0090-elements-2.js |
| topApprox | 3639 | 13 | — | 0090-elements-2.js |
| resultLines | 3653 | 7 | — | 0090-elements-2.js |
| hasUnits | 3661 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3666 | 7 | — | 0090-elements-2.js |
| numberNodes | 3676 | 41 | — | 0090-elements-2.js |
| plainInto | 3718 | 13 | — | 0090-elements-2.js |
| groupText | 3737 | 14 | — | 0090-elements-2.js |
| mathWords | 3755 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3819 | 8 | — | 0090-elements-2.js |
| mjLoad | 3833 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3853 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3890 | 7 | — | 0090-elements-2.js |
| showResult | 3897 | 20 | — | 0090-elements-2.js |
| showReply | 3917 | 1 | — | 0090-elements-2.js |
| fitLines | 3920 | 27 | — | 0090-elements-2.js |
| mathResult | 3953 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4094 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4095 | 6 | — | 0090-elements-2.js |
| endsOpen | 4102 | 1 | — | 0090-elements-2.js |
| localMessage | 4103 | 13 | — | 0090-elements-2.js |
| sayable | 4124 | 1 | — | 0090-elements-2.js |
| POLE | 4125 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4126 | 1 | — | 0090-elements-2.js |
| typedCall | 4128 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4139 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4152 | 1 | — | 0100-giac-1.js |
| casKind | 4153 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4172 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4184 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4194 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4204 | 10 | — | 0100-giac-1.js |
| casHint | 4215 | 13 | — | 0100-giac-1.js |
| casLoad | 4231 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4235 | 9 | — | 0100-giac-1.js |
| casFailText | 4246 | 1 | — | 0100-giac-1.js |
| casPlain | 4253 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4254 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4259 | 6 | — | 0100-giac-1.js |
| casSame | 4267 | 5 | — | 0100-giac-1.js |
| casNum | 4288 | 6 | — | 0100-giac-1.js |
| casClose | 4296 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4301 | 1 | — | 0100-giac-1.js |
| listOf | 4302 | 1 | — | 0100-giac-1.js |
| casCheck | 4303 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4411 | 5 | — | 0100-giac-1.js |
| casDefinite | 4421 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4473 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4505 | 23 | — | 0100-giac-1.js |
| topSplit | 4529 | 9 | — | 0100-giac-1.js |
| casAngled | 4544 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4550 | 12 | — | 0100-giac-1.js |
| casTry | 4562 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4697 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4716 | 65 | — | 0100-giac-1.js |
| topArgs | 4782 | 10 | — | 0100-giac-1.js |
| engineForm | 4796 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4797 | 77 | — | 0100-giac-1.js |
| exactAgain | 4885 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4896 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4933 | 15 | — | 0100-giac-1.js |
| quantityName | 4948 | 1 | — | 0100-giac-1.js |
| dimText | 4950 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4962 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4967 | 25 | — | 0100-giac-1.js |
| showPreview | 5000 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5012 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5013 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5014 | 36 | — | 0100-giac-1.js |
| inchHint | 5053 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5064 | 1 | — | 0100-giac-1.js |
| symbolNote | 5067 | 20 | — | 0100-giac-1.js |
| inchNote | 5087 | 11 | — | 0100-giac-1.js |
| cutMessage | 5099 | 6 | — | 0100-giac-1.js |
| commit | 5117 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5129 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5394 | 1 | — | 0100-giac-1.js |
| keptStale | 5395 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5397 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5401 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5408 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5452 | 19 | — | 0100-giac-1.js |
| releaseKept | 5473 | 31 | kept | 0100-giac-1.js |
| keptCut | 5509 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5557 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5580 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5590 | 16 | — | 0100-giac-1.js |
| definitionMade | 5606 | 27 | — | 0100-giac-1.js |
| setInput | 5633 | 8 | — | 0100-giac-1.js |
| hasAns | 5647 | 1 | — | 0110-giac-2.js |
| ansResolved | 5648 | 13 | — | 0110-giac-2.js |
| ansAgain | 5666 | 22 | ansLater | 0110-giac-2.js |
| announce | 5711 | 7 | — | 0110-giac-2.js |
| formBoxes | 5744 | 1 | — | 0110-giac-2.js |
| cfRow | 5746 | 1 | — | 0110-giac-2.js |
| cfCol | 5747 | 1 | — | 0110-giac-2.js |
| cfOp | 5748 | 1 | — | 0110-giac-2.js |
| cfBig | 5749 | 1 | — | 0110-giac-2.js |
| cfT | 5750 | 1 | — | 0110-giac-2.js |
| cfLbl | 5751 | 1 | — | 0110-giac-2.js |
| textWidth | 5851 | 1 | — | 0110-giac-2.js |
| cfTeX | 5853 | 1 | — | 0110-giac-2.js |
| renderTeX | 5854 | 4 | — | 0110-giac-2.js |
| scanBox | 5862 | 11 | — | 0110-giac-2.js |
| boxText | 5874 | 5 | — | 0110-giac-2.js |
| isName | 5879 | 1 | — | 0110-giac-2.js |
| asUnknown | 5882 | 5 | — | 0110-giac-2.js |
| formUnknown | 5890 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5892 | 9 | — | 0110-giac-2.js |
| formVar | 5902 | 5 | — | 0110-giac-2.js |
| formValue | 5907 | 10 | — | 0110-giac-2.js |
| eqNames | 5918 | 4 | — | 0110-giac-2.js |
| countEq | 5922 | 1 | — | 0110-giac-2.js |
| formProblems | 5924 | 36 | — | 0110-giac-2.js |
| formMissing | 5961 | 9 | — | 0110-giac-2.js |
| openForm | 5971 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6094 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6156 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6180 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6230 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6234 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6269 | 7 | — | 0110-giac-2.js |
| showCellPos | 6276 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6281 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6309 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6319 | 1 | — | 0110-giac-2.js |
| buildEquations | 6320 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6354 | 2 | — | 0110-giac-2.js |
| removeEquation | 6356 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6367 | 6 | — | 0110-giac-2.js |
| eqSide | 6374 | 5 | — | 0110-giac-2.js |
| solveExpr | 6379 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6393 | 4 | — | 0110-giac-2.js |
| closeForm | 6397 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6409 | 4 | — | 0110-giac-2.js |
| focusBox | 6416 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6425 | 11 | — | 0110-giac-2.js |
| formEnter | 6439 | 17 | — | 0110-giac-2.js |
| formChanged | 6456 | 67 | — | 0110-giac-2.js |
| revealResult | 6527 | 14 | — | 0110-giac-2.js |
| formInsert | 6542 | 17 | — | 0110-giac-2.js |
| formCalculate | 6559 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6592 | 8 | — | 0110-giac-2.js |
| formRestore | 6600 | 8 | — | 0110-giac-2.js |
| formRemember | 6609 | 19 | — | 0110-giac-2.js |
| keepDraft | 6631 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6636 | 5 | — | 0110-giac-2.js |
| formStep | 6642 | 14 | — | 0110-giac-2.js |
| formClear | 6656 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6667 | 23 | — | 0110-giac-2.js |
| matrixCells | 6691 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6701 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6714 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6731 | 11 | — | 0110-giac-2.js |
| pasteValue | 6744 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6752 | 10 | — | 0110-giac-2.js |
| pastedValues | 6763 | 12 | — | 0110-giac-2.js |
| pasteText | 6777 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6783 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6850 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6859 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6888 | 27 | — | 0110-giac-2.js |
| parseBlock | 6915 | 17 | — | 0110-giac-2.js |
| formPaste | 6932 | 42 | — | 0110-giac-2.js |
| splitTop | 6976 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6987 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7030 | 8 | — | 0110-giac-2.js |
| hasX | 7044 | 1 | — | 0110-giac-2.js |
| hasVar | 7045 | 1 | — | 0110-giac-2.js |
| r6 | 7046 | 1 | — | 0110-giac-2.js |
| eqVars | 7047 | 4 | — | 0110-giac-2.js |
| formGraphable | 7051 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7071 | 11 | — | 0110-giac-2.js |
| around | 7082 | 1 | — | 0110-giac-2.js |
| pairText | 7083 | 1 | — | 0110-giac-2.js |
| formGraph | 7084 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7168 | 11 | — | 0120-giac-3.js |
| plotSystem | 7180 | 15 | — | 0120-giac-3.js |
| matrixRows | 7206 | 15 | — | 0120-giac-3.js |
| graphRoute | 7221 | 32 | — | 0120-giac-3.js |
| graphOf | 7253 | 23 | — | 0120-giac-3.js |
| graphLabel | 7277 | 2 | — | 0120-giac-3.js |
| plottable | 7284 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7293 | 1 | — | 0120-giac-3.js |
| beforeClose | 7295 | 4 | — | 0120-giac-3.js |
| selectBox | 7301 | 17 | — | 0120-giac-3.js |
| firstPart | 7320 | 5 | — | 0120-giac-3.js |
| referenceParts | 7338 | 1 | — | 0120-giac-3.js |
| referenceText | 7339 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7340 | 1 | — | 0120-giac-3.js |
| lineRefs | 7342 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7343 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7365 | 16 | — | 0120-giac-3.js |
| rowValue | 7411 | 7 | — | 0120-giac-3.js |
| insertText | 7421 | 7 | — | 0120-giac-3.js |
| wrapValue | 7428 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7442 | 7 | — | 0120-giac-3.js |
| roundHowText | 7450 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7456 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7481 | 4 | — | 0120-giac-3.js |
| halfUlp | 7486 | 5 | — | 0120-giac-3.js |
| keptValue | 7498 | 7 | — | 0120-giac-3.js |
| applyUnc | 7507 | 10 | — | 0120-giac-3.js |
| settlePM | 7521 | 1 | — | 0120-giac-3.js |
| settleUnc | 7526 | 21 | — | 0120-giac-3.js |
| pmRight | 7565 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7566 | 1 | — | 0120-giac-3.js |
| lossKind | 7567 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7582 | 1 | — | 0120-giac-3.js |
| lossFound | 7585 | 17 | — | 0120-giac-3.js |
| settleLoss | 7604 | 31 | — | 0120-giac-3.js |
| lossPreview | 7637 | 6 | — | 0120-giac-3.js |
| decParts | 7645 | 6 | — | 0120-giac-3.js |
| sigDigits | 7652 | 1 | — | 0120-giac-3.js |
| roundSig | 7654 | 12 | — | 0120-giac-3.js |
| decAgree | 7667 | 7 | — | 0120-giac-3.js |
| curPrecision | 7675 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7679 | 1 | — | 0120-giac-3.js |
| ansBack | 7695 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7714 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7717 | 1 | — | 0120-giac-3.js |
| bigTried | 7718 | 1 | — | 0120-giac-3.js |
| hpGet | 7719 | 1 | — | 0120-giac-3.js |
| selUnc | 7723 | 5 | — | 0120-giac-3.js |
| lineUsable | 7729 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7731 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7735 | 5 | — | 0120-giac-3.js |
| refApprox | 7741 | 10 | — | 0120-giac-3.js |
| refineRefs | 7755 | 30 | — | 0120-giac-3.js |
| lineAgain | 7790 | 1 | — | 0120-giac-3.js |
| bigExact | 7791 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7833 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7845 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7851 | 4 | — | 0120-giac-3.js |
| insertResult | 7856 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7894 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7903 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7905 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7911 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7912 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7920 | 1 | — | 0120-giac-3.js |
| renderHistory | 7928 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7967 | 4 | — | 0120-giac-3.js |
| drawOlder | 7971 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7986 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7990 | 12 | — | 0120-giac-3.js |
| historyItem | 8003 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8066 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8092 | 16 | — | 0120-giac-3.js |
| oneItems | 8114 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8115 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8116 | 11 | — | 0120-giac-3.js |
| oneLines | 8127 | 14 | — | 0120-giac-3.js |
| edgeFade | 8143 | 6 | — | 0120-giac-3.js |
| fadeSel | 8153 | 1 | — | 0120-giac-3.js |
| fadesIn | 8154 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8167 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8176 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8202 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8253 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8254 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8262 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8296 | 92 | — | 0120-giac-3.js |
| functionOfX | 8391 | 8 | — | 0120-giac-3.js |
| outerParens | 8400 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8419 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8478 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8488 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8498 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8511 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8515 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8527 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8539 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8542 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8562 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8568 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8569 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8576 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8605 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8606 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8610 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8630 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8743 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8790 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8979 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9044 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9076 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9096 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10208 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10220 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10243 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10246 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10250 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10267 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10271 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10272 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10284 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10295 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10357 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10396 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10514 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10556 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10563 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10564 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10577 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10578 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10579 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10585 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10611 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10619 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10685 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10727 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10736 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10745 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10754 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10764 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10778 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10794 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10799 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10811 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10812 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10813 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10815 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10818 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10825 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10837 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10838 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10840 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10849 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10852 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10863 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10864 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10881 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10897 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10912 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10926 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10927 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10929 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10976 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10994 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11002 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11023 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11024 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11035 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11048 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11082 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11096 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11250 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11259 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11277 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11286 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11307 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11313 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11334 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11340 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11350 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11365 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11397 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11402 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11441 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11470 | 17 | — | 0150-a-line-of-the.js |
| panel | 11489 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11534 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11601 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11609 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11630 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11635 | 14 | — | 0160-examples.js |
| runStarter | 11649 | 6 | nextOpts | 0160-examples.js |
| useExample | 11799 | 5 | — | 0160-examples.js |
| openExamples | 11804 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11838 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11873 | 7 | — | 0170-catalogs.js |
| catName | 11917 | 1 | — | 0170-catalogs.js |
| openCatalog | 12036 | 73 | — | 0170-catalogs.js |
| catalogRow | 12109 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12142 | 11 | — | 0170-catalogs.js |
| useItem | 12153 | 5 | — | 0170-catalogs.js |
| unitText | 12195 | 5 | — | 0170-catalogs.js |
| loadSugData | 12200 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12207 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12235 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12251 | 15 | — | 0170-catalogs.js |
| unitsIn | 12268 | 14 | — | 0170-catalogs.js |
| unitNote | 12282 | 1 | — | 0170-catalogs.js |
| conversionChips | 12284 | 13 | — | 0170-catalogs.js |
| nameChips | 12299 | 40 | — | 0170-catalogs.js |
| unitCategory | 12340 | 4 | — | 0170-catalogs.js |
| showSuggest | 12344 | 11 | — | 0170-catalogs.js |
| applySuggest | 12356 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12377 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12419 | 62 | — | 0170-catalogs.js |
| argContext | 12486 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12504 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12540 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12568 | 1 | — | 0180-plot.js |
| topParts | 12570 | 12 | — | 0180-plot.js |
| topEquals | 12583 | 9 | — | 0180-plot.js |
| lineItems | 12595 | 28 | — | 0180-plot.js |
| equal2dKey | 12627 | 1 | — | 0180-plot.js |
| equal2dFor | 12628 | 9 | — | 0180-plot.js |
| plotItems | 12637 | 7 | — | 0180-plot.js |
| itemDefines | 12647 | 1 | — | 0180-plot.js |
| boxKind | 12661 | 1 | — | 0180-plot.js |
| tRange | 12663 | 1 | — | 0180-plot.js |
| sampleCurve | 12665 | 27 | — | 0180-plot.js |
| marchCells | 12694 | 48 | — | 0180-plot.js |
| gridAxis | 12742 | 1 | — | 0180-plot.js |
| computeImplicit | 12744 | 50 | — | 0180-plot.js |
| implicitWindow | 12795 | 8 | — | 0180-plot.js |
| shownExpr | 12806 | 1 | — | 0180-plot.js |
| setItems | 12807 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12848 | 1 | — | 0190-sliders.js |
| sliderLetters | 12850 | 13 | — | 0190-sliders.js |
| withSliders | 12864 | 4 | — | 0190-sliders.js |
| sliderOf | 12871 | 9 | — | 0190-sliders.js |
| sliderSet | 12880 | 5 | — | 0190-sliders.js |
| sliderValues | 12885 | 5 | — | 0190-sliders.js |
| sliderShown | 12890 | 1 | — | 0190-sliders.js |
| sliderBox | 12893 | 123 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13017 | 22 | — | 0190-sliders.js |
| sliderGif | 13041 | 39 | — | 0190-sliders.js |
| frameWithBand | 13081 | 12 | — | 0190-sliders.js |
| closedCurve | 13095 | 6 | — | 0190-sliders.js |
| selfCrossings | 13107 | 35 | — | 0190-sliders.js |
| crossesItself | 13142 | 38 | — | 0190-sliders.js |
| overlapShare | 13183 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13219 | 1 | — | 0190-sliders.js |
| curveValue | 13220 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13236 | 23 | — | 0190-sliders.js |
| computeCurves | 13259 | 12 | — | 0190-sliders.js |
| curvesBox | 13272 | 8 | — | 0190-sliders.js |
| drawCurves | 13280 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13300 | 10 | — | 0190-sliders.js |
| openPlot | 13310 | 197 | — | 0190-sliders.js |
| openPlotWith | 13515 | 30 | — | 0190-sliders.js |
| askEngine | 13551 | 4 | — | 0190-sliders.js |
| numValue | 13559 | 4 | — | 0190-sliders.js |
| exactText | 13564 | 4 | — | 0190-sliders.js |
| applyPending | 13569 | 45 | — | 0190-sliders.js |
| compute | 13614 | 92 | — | 0190-sliders.js |
| autoView | 13706 | 50 | — | 0190-sliders.js |
| ctlRoom | 13757 | 4 | — | 0190-sliders.js |
| withoutRoom | 13762 | 5 | — | 0190-sliders.js |
| gifRoom | 13768 | 5 | — | 0190-sliders.js |
| niceStep | 13773 | 6 | — | 0190-sliders.js |
| engineNum | 13780 | 3 | — | 0190-sliders.js |
| fmt | 13784 | 7 | — | 0190-sliders.js |
| gridValues | 13793 | 8 | — | 0190-sliders.js |
| viewOk | 13802 | 4 | — | 0190-sliders.js |
| draw | 13806 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13917 | 27 | — | 0190-sliders.js |
| shortValue | 13946 | 10 | — | 0190-sliders.js |
| zoom | 13956 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13987 | 134 | — | 0190-sliders.js |
| showPoint | 14121 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14147 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14196 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14197 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14202 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14218 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14222 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14223 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14238 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14267 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14277 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14298 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14350 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14354 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14355 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14357 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14366 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14377 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14388 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14399 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14424 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14439 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14460 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14474 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14493 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14511 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14513 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14526 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14553 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14555 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14560 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14573 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14581 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14583 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14602 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14625 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14631 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14639 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14658 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14689 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14701 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14714 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14716 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14721 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14727 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14728 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14730 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14731 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14738 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14756 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14783 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14851 | 56 | — | 0230-area.js |
| syncAreaBox | 14908 | 8 | — | 0230-area.js |
| setAreaOpen | 14918 | 11 | — | 0230-area.js |
| revToggled | 14931 | 11 | — | 0230-area.js |
| revFailed | 14950 | 6 | — | 0230-area.js |
| revLit | 14956 | 1 | — | 0230-area.js |
| revTo3d | 14957 | 25 | — | 0230-area.js |
| revHint | 14984 | 13 | — | 0230-area.js |
| revReady | 14999 | 7 | — | 0230-area.js |
| buildShapes | 15010 | 27 | — | 0230-area.js |
| buildShapes2d | 15037 | 1 | — | 0230-area.js |
| drawShape2d | 15040 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15051 | 19 | — | 0230-area.js |
| areaG | 15070 | 1 | — | 0230-area.js |
| areaTyped | 15074 | 1 | — | 0230-area.js |
| areaPairChanged | 15075 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15142 | 16 | — | 0230-area.js |
| findCrossings | 15162 | 34 | — | 0230-area.js |
| crossingsOver | 15199 | 12 | — | 0230-area.js |
| niceNumber | 15213 | 14 | — | 0230-area.js |
| short | 15227 | 1 | — | 0230-area.js |
| numberPart | 15229 | 4 | — | 0230-area.js |
| splitRoots | 15234 | 8 | — | 0230-area.js |
| computeArea | 15245 | 10 | — | 0230-area.js |
| areaKey | 15256 | 4 | — | 0230-area.js |
| showAreaMode | 15260 | 7 | — | 0230-area.js |
| setAreaMode | 15267 | 11 | — | 0230-area.js |
| revealArea | 15279 | 9 | — | 0230-area.js |
| computeAreaOnly | 15289 | 75 | — | 0230-area.js |
| seriesY | 15366 | 11 | — | 0230-area.js |
| drawArea | 15377 | 88 | — | 0230-area.js |
| fmtK | 15466 | 5 | — | 0230-area.js |
| revState | 15472 | 4 | — | 0230-area.js |
| revUndoable | 15476 | 12 | — | 0230-area.js |
| revRestore | 15488 | 7 | — | 0230-area.js |
| revOpen | 15496 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15515 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15516 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15518 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15523 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15535 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15538 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15552 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15586 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15593 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15601 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15621 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15631 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15635 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15690 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15692 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15830 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15857 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15938 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16082 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16114 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16127 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16143 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16144 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16146 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16158 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16171 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16178 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16182 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16193 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16399 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16416 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16582 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16600 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16603 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16627 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16647 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16654 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16679 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16692 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16758 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16872 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16907 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16920 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16950 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16972 | 1 | — | 0260-volume.js |
| shapeTo3d | 16974 | 7 | — | 0260-volume.js |
| buildVolume3d | 16981 | 143 | — | 0260-volume.js |
| volumeAuto | 17126 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17138 | 6 | — | 0260-volume.js |
| drawSphere | 17146 | 25 | — | 0260-volume.js |
| clearVolume | 17172 | 8 | — | 0260-volume.js |
| setVolumeShade | 17182 | 15 | — | 0260-volume.js |
| solidNow | 17205 | 7 | — | 0260-volume.js |
| showSolidValues | 17212 | 17 | — | 0260-volume.js |
| solidRefresh | 17230 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17235 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17242 | 30 | — | 0260-volume.js |
| volumeSetup | 17273 | 10 | — | 0260-volume.js |
| realRegion | 17293 | 10 | — | 0260-volume.js |
| findRealRegion | 17303 | 58 | — | 0260-volume.js |
| signChanges | 17362 | 9 | — | 0260-volume.js |
| polar | 17371 | 1 | — | 0260-volume.js |
| regionExpr | 17374 | 6 | — | 0260-volume.js |
| regionNumeric | 17382 | 10 | — | 0260-volume.js |
| regionDigits | 17393 | 1 | — | 0260-volume.js |
| regionExact | 17399 | 1 | — | 0260-volume.js |
| regionIntegral | 17402 | 9 | — | 0260-volume.js |
| aboutValue | 17412 | 1 | — | 0260-volume.js |
| computeVolume | 17415 | 32 | — | 0260-volume.js |
| encOffer | 17450 | 9 | — | 0260-volume.js |
| computeSurface | 17461 | 64 | — | 0260-volume.js |
| encD | 17548 | 1 | — | 0260-volume.js |
| encGrid | 17550 | 5 | — | 0260-volume.js |
| encParts | 17556 | 22 | — | 0260-volume.js |
| encEdge | 17580 | 14 | — | 0260-volume.js |
| nearSimples | 17595 | 12 | — | 0260-volume.js |
| nearSimple | 17607 | 1 | — | 0260-volume.js |
| shiftSq | 17609 | 1 | — | 0260-volume.js |
| encValues | 17611 | 1 | — | 0260-volume.js |
| encRound | 17613 | 39 | — | 0260-volume.js |
| encRect | 17654 | 33 | — | 0260-volume.js |
| encSum | 17689 | 28 | — | 0260-volume.js |
| encNumeric | 17719 | 6 | — | 0260-volume.js |
| encText | 17726 | 12 | — | 0260-volume.js |
| encExpr | 17740 | 13 | — | 0260-volume.js |
| encIntegral | 17755 | 20 | — | 0260-volume.js |
| encRegion | 17778 | 34 | — | 0260-volume.js |
| computeEnclosed | 17813 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17903 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17904 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17917 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17929 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17950 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17952 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18051 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18123 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18140 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18140 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18142 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18149 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18164 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18172 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18178 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18212 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18222 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18234 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18318 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18324 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18333 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18406 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18408 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18417 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18442 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18473 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18539 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18559 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18572 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18583 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18584 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18590 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18640 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18641 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18647 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18671 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18680 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18711 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18718 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18721 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18728 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18746 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18750 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18773 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18780 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18785 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18786 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18969 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18982 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19032 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19040 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19056 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19090 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19108 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19109 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19116 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19122 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19134 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19139 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19154 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19173 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19194 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19244 | 10 | — | 0290-3d-plot-1.js |
| labText | 19255 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19258 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19259 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19270 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19285 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19290 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19309 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19324 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19353 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19355 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19357 | 1 | — | 0290-3d-plot-1.js |
| digits | 19359 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19369 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19373 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19380 | 29 | — | 0290-3d-plot-1.js |
| digText | 19410 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19419 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19421 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19423 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19427 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19439 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19519 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19528 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19544 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19551 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19720 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19747 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19776 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19797 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19809 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19822 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19835 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19895 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19898 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19927 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20005 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20036 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20078 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20124 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20131 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20137 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20146 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20151 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20157 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20158 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20159 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20163 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20164 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20165 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20173 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20225 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20249 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20306 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20336 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20367 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20391 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20398 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20453 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20460 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20671 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20690 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20733 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20736 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20737 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20739 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20743 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20749 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20864 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20913 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20933 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21068 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21081 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21138 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21259 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21424 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21467 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21667 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21688 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21690 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21701 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21720 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21751 | 1 | — | 0310-3d-plot-3.js |
| pp | 21753 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21756 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21763 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21773 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21780 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21818 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21858 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21866 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21873 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21903 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21905 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21912 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21929 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21943 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22018 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22133 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22203 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22232 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22285 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22310 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22369 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22381 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22633 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22637 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23420 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23433 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23454 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23485 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23705 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23706 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23708 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23717 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23718 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23720 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23723 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23724 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23730 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23741 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23742 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23755 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23788 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23802 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23822 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23845 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23869 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23890 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23905 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23925 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23950 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23960 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23983 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 23996 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24022 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24551 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24557 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24559 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24578 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24636 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24640 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24646 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24654 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24666 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24868 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24871 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24874 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24875 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24876 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24902 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24909 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24921 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24930 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24950 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24973 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24979 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24983 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25002 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25040 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25084 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25118 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25120 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25121 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25127 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25129 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25141 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25154 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25166 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25177 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25196 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25209 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25231 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25238 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25250 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25255 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25300 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25328 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25343 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25380 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25448 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25661 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25686 | 14 | — | 0380-user-definitions.js |
| noteNames | 25701 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25717 | 26 | — | 0380-user-definitions.js |
| renameDef | 25747 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25756 | 1 | — | 0380-user-definitions.js |
| openDefs | 25757 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25904 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25912 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25931 | 9 | — | 0390-exchange-rates.js |
| openRates | 25940 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25974 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25984 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25985 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25994 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26005 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26015 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26059 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26080 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26092 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26105 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26118 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26119 | 28 | — | 0400-history-search-selection.js |
| selKey | 26152 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26153 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26177 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26202 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26210 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26238 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26246 | 12 | — | 0400-history-search-selection.js |
| selMore | 26258 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26331 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26336 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26348 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26349 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26365 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26374 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26399 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26424 | 12 | — | 0410-memory-keys.js |
| showMemory | 26436 | 6 | — | 0410-memory-keys.js |
| memOp | 26448 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26465 | 3 | — | 0410-memory-keys.js |
| memAdd | 26468 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26518 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26535 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26545 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26551 | 5 | — | 0420-what-is-new.js |
| closeNews | 26558 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26559 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26604 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26627 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26628 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26631 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26642 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26644 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26673 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26683 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26688 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26697 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26747 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26749 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26765 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26774 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26783 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26801 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26823 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26841 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26850 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26867 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26870 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26876 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26885 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26895 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26906 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26929 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26950 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26951 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26965 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26971 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26977 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26992 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27096 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27103 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27131 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27137 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27146 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27153 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27162 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27167 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27172 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27173 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27174 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27183 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27188 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27199 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27206 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27230 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27233 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27250 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27281 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27288 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27291 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27294 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27298 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27309 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27328 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27546 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27564 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27566 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27574 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27577 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27586 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27593 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27600 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27628 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27629 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27633 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27645 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27659 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27721 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27754 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27843 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27856 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27889 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27952 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27954 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27990 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27997 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27999 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28000 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28002 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28002 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28003 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28005 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28007 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28008 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28011 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28015 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28015 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28017 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28018 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28019 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28021 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28023 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28036 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28042 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28045 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28046 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28050 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28111 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28121 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28131 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28234 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28309 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28359 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28432 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28472 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28477 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28483 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28541 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28548 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28550 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28570 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28571 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28572 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28574 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28577 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28578 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28624 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28639 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28643 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28649 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28655 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28701 | 1 | — | 0450-conversion.js |
| fuelFrom | 28702 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28705 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28724 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28726 | 5 | — | 0460-statistics-1.js |
| statNum | 28732 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28747 | 5 | — | 0460-statistics-1.js |
| statVal | 28756 | 4 | — | 0460-statistics-1.js |
| statPlain | 28768 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28779 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28791 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28803 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28816 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28823 | 4 | — | 0460-statistics-1.js |
| statMedian | 28833 | 1 | — | 0460-statistics-1.js |
| statSum | 28837 | 5 | — | 0460-statistics-1.js |
| statOne | 28843 | 17 | — | 0460-statistics-1.js |
| allSame | 28863 | 1 | — | 0460-statistics-1.js |
| statLine | 28866 | 17 | — | 0460-statistics-1.js |
| statR2 | 28885 | 10 | — | 0460-statistics-1.js |
| statModels | 28896 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29015 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29025 | 14 | — | 0460-statistics-1.js |
| slipKey | 29067 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29069 | 155 | — | 0460-statistics-1.js |
| importDecode | 29239 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29256 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29277 | 7 | — | 0460-statistics-1.js |
| importParse | 29285 | 33 | — | 0460-statistics-1.js |
| importFailText | 29318 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29329 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29344 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29419 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29443 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29449 | 2 | — | 0460-statistics-1.js |
| noteWord | 29453 | 1 | — | 0460-statistics-1.js |
| noteUses | 29455 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29469 | 668 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30142 | 9 | — | 0460-statistics-1.js |
| DISTS | 30152 | 7 | — | 0460-statistics-1.js |
| distCheck | 30161 | 7 | — | 0460-statistics-1.js |
| distPdf | 30169 | 14 | — | 0460-statistics-1.js |
| distMoments | 30204 | 7 | — | 0470-statistics-2.js |
| distRange | 30211 | 8 | — | 0470-statistics-2.js |
| distExpr | 30225 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30242 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30285 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30313 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30329 | 8 | — | 0470-statistics-2.js |
| tickNum | 30337 | 1 | — | 0470-statistics-2.js |
| binStep | 30341 | 10 | — | 0470-statistics-2.js |
| statPoly | 30352 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30373 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30375 | 1 | — | 0470-statistics-2.js |
| statsNow | 30381 | 1 | — | 0470-statistics-2.js |
| statsWith | 30388 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30400 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30423 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30437 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31174 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31539 | 1 | — | 0480-tools-1.js |
| toolMatches | 31540 | 6 | — | 0480-tools-1.js |
| toolTexts | 31551 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31564 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31573 | 4 | — | 0480-tools-1.js |
| toolMoment | 31582 | 1 | — | 0480-tools-1.js |
| toolCopy | 31583 | 1 | — | 0480-tools-1.js |
| toolKeep | 31584 | 1 | — | 0480-tools-1.js |
| toolMemo | 31586 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31587 | 1 | — | 0480-tools-1.js |
| itApi | 31588 | 8 | — | 0480-tools-1.js |
| loadCAD | 31597 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31603 | 4 | — | 0480-tools-1.js |
| cadApi | 31607 | 12 | — | 0480-tools-1.js |
| openCAD | 31619 | 4 | — | 0480-tools-1.js |
| pickCad | 31625 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31650 | 8 | — | 0480-tools-1.js |
| cadArrived | 31658 | 26 | — | 0480-tools-1.js |
| loadAR | 31685 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31688 | 4 | — | 0480-tools-1.js |
| arApi | 31694 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31701 | 3 | — | 0480-tools-1.js |
| loadTech | 31707 | 4 | — | 0480-tools-1.js |
| jsonOf | 31711 | 1 | — | 0480-tools-1.js |
| techApi | 31712 | 23 | — | 0480-tools-1.js |
| openTech | 31735 | 3 | — | 0480-tools-1.js |
| addToolLine | 31740 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31754 | 1 | — | 0480-tools-1.js |
| itKindOf | 31759 | 15 | — | 0480-tools-1.js |
| itWork | 31774 | 4 | — | 0480-tools-1.js |
| itPreview | 31779 | 8 | — | 0480-tools-1.js |
| itCommit | 31788 | 8 | — | 0480-tools-1.js |
| updateItBand | 31799 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31815 | 3 | — | 0480-tools-1.js |
| useTool | 31818 | 11 | — | 0480-tools-1.js |
| toolRow | 31829 | 5 | — | 0480-tools-1.js |
| openTools | 31834 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31900 | 2 | — | 0480-tools-1.js |
| PV | 31903 | 23 | — | 0480-tools-1.js |
| PHYS | 31928 | 144 | — | 0480-tools-1.js |
| sigDigits | 32073 | 8 | — | 0480-tools-1.js |
| sigRound | 32083 | 13 | — | 0480-tools-1.js |
| unitShow | 32097 | 1 | — | 0480-tools-1.js |
| supNum | 32098 | 1 | — | 0480-tools-1.js |
| unitDim | 32101 | 8 | — | 0480-tools-1.js |
| physValue | 32111 | 11 | — | 0480-tools-1.js |
| physParse | 32123 | 6 | — | 0480-tools-1.js |
| physSolve | 32130 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32170 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32371 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32372 | 1 | — | 0480-tools-1.js |
| prRng | 32375 | 5 | — | 0480-tools-1.js |
| prGcd | 32380 | 1 | — | 0480-tools-1.js |
| prQ | 32381 | 1 | — | 0480-tools-1.js |
| prQtext | 32382 | 1 | — | 0480-tools-1.js |
| prPoly | 32385 | 9 | — | 0480-tools-1.js |
| prMake | 32395 | 75 | — | 0480-tools-1.js |
| prSteps | 32471 | 1 | — | 0480-tools-1.js |
| prAsk | 32472 | 6 | — | 0480-tools-1.js |
| prAnswer | 32479 | 8 | — | 0480-tools-1.js |
| prParts | 32488 | 7 | — | 0480-tools-1.js |
| prJudge | 32496 | 23 | — | 0480-tools-1.js |
| prHint | 32520 | 11 | — | 0480-tools-1.js |
| prRedo | 32531 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32532 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32533 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32537 | 2 | — | 0480-tools-1.js |
| prIsIT | 32539 | 1 | — | 0480-tools-1.js |
| prSub | 32540 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32541 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32542 | 76 | — | 0480-tools-1.js |
| prAskIT | 32618 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32644 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32656 | 18 | — | 0480-tools-1.js |
| prHintIT | 32675 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32703 | 32 | — | 0480-tools-1.js |
| itGoName | 32851 | 6 | — | 0490-tools-2.js |
| itGo | 32857 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32862 | 23 | — | 0490-tools-2.js |
| openITIndex | 32885 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32899 | 13 | — | 0490-tools-2.js |
| prPrint | 32912 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32922 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33032 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33116 | 1 | — | 0490-tools-2.js |
| cardOf | 33125 | 1 | — | 0490-tools-2.js |
| levelName | 33126 | 1 | — | 0490-tools-2.js |
| openLearn | 33127 | 30 | — | 0490-tools-2.js |
| cardGraph | 33158 | 34 | — | 0490-tools-2.js |
| cardExample | 33196 | 18 | — | 0490-tools-2.js |
| cardSection | 33214 | 1 | — | 0490-tools-2.js |
| symLearned | 33231 | 1 | — | 0490-tools-2.js |
| symDictInto | 33232 | 26 | — | 0490-tools-2.js |
| symExample | 33262 | 7 | — | 0490-tools-2.js |
| symSlider | 33270 | 25 | — | 0490-tools-2.js |
| openSymCard | 33296 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33323 | 33 | — | 0490-tools-2.js |
| openCard | 33357 | 34 | — | 0490-tools-2.js |
| autoArgs | 33392 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33402 | 27 | — | 0490-tools-2.js |
| keyWhere | 33433 | 8 | — | 0490-tools-2.js |
| howShown | 33441 | 1 | — | 0490-tools-2.js |
| howGo | 33442 | 1 | — | 0490-tools-2.js |
| howRow | 33443 | 9 | — | 0490-tools-2.js |
| cardForLine | 33453 | 24 | — | 0490-tools-2.js |
| cardKeys | 33478 | 1 | — | 0490-tools-2.js |
| cardHow | 33483 | 7 | — | 0490-tools-2.js |
| lsE | 33491 | 1 | — | 0490-tools-2.js |
| lsS | 33492 | 1 | — | 0490-tools-2.js |
| lessonFill | 33503 | 10 | — | 0490-tools-2.js |
| prHow | 33514 | 1 | — | 0490-tools-2.js |
| unitSheet | 33517 | 10 | — | 0490-tools-2.js |
| newestLine | 33530 | 1 | — | 0490-tools-2.js |
| openToolId | 33531 | 1 | — | 0490-tools-2.js |
| open3dTry | 33532 | 7 | — | 0490-tools-2.js |
| needLine | 33539 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33540 | 36 | — | 0490-tools-2.js |
| openAppCard | 33576 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33595 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33600 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33608 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33620 | 8 | — | 0500-lists.js |
| openLists | 33628 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33638 | 45 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33700 | 2 | — | 0510-result-actions.js |
| copyActs | 33702 | 1 | — | 0510-result-actions.js |
| valueSheet | 33703 | 6 | — | 0510-result-actions.js |
| resultSheet | 33711 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33725 | 7 | — | 0510-result-actions.js |
| keepResult | 33737 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33904 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34109 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34146 | 10 | — | 0520-settings.js |
| fitBar | 34162 | 8 | — | 0520-settings.js |
| fitEntry | 34180 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34196 | 10 | — | 0520-settings.js |
| precisionSheet | 34207 | 14 | — | 0520-settings.js |
| cycle | 34221 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34247 | 5 | — | 0530-about.js |
| shareApp | 34253 | 6 | — | 0530-about.js |
| sendFeedback | 34261 | 9 | — | 0530-about.js |
| openAbout | 34270 | 51 | — | 0530-about.js |
| loadLicenses | 34322 | 10 | — | 0530-about.js |
| openLicenses | 34332 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34362 | 1 | — | 0540-pro.js |
| proPrompt | 34368 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34405 | 5 | — | 0540-pro.js |
| openTerms | 34413 | 1 | — | 0540-pro.js |
| cautionLine | 34419 | 4 | — | 0540-pro.js |
| joinSentences | 34424 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34429 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34441 | 1 | — | 0540-pro.js |
| PRO_LINE | 34443 | 24 | — | 0540-pro.js |
| PRO_INFO | 34468 | 32 | — | 0540-pro.js |
| proFeatures | 34504 | 7 | — | 0540-pro.js |
| proIco | 34534 | 6 | — | 0540-pro.js |
| freeFeatures | 34541 | 6 | — | 0540-pro.js |
| openPro | 34547 | 7 | — | 0540-pro.js |
| proStrip | 34558 | 18 | — | 0540-pro.js |
| fillPro | 34576 | 78 | — | 0540-pro.js |
| buyPro | 34654 | 4 | — | 0540-pro.js |
| restorePro | 34658 | 5 | — | 0540-pro.js |
| proChanged | 34664 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34680 | 30 | — | 0550-export.js |
| plainNumber | 34715 | 4 | — | 0550-export.js |
| clearHistImport | 34727 | 4 | histImport | 0550-export.js |
| importHistory | 34731 | 6 | histImport | 0550-export.js |
| csvContext | 34752 | 6 | — | 0550-export.js |
| readContext | 34758 | 13 | — | 0550-export.js |
| mapSnapshot | 34771 | 1 | — | 0550-export.js |
| fitFormOk | 34776 | 1 | — | 0550-export.js |
| histArith | 34782 | 28 | — | 0550-export.js |
| histValueOk | 34810 | 1 | — | 0550-export.js |
| histDec | 34818 | 1 | — | 0550-export.js |
| histKindCell | 34826 | 1 | — | 0550-export.js |
| histValueCell | 34833 | 1 | — | 0550-export.js |
| histSolFits | 34836 | 9 | — | 0550-export.js |
| histValueFits | 34848 | 21 | — | 0550-export.js |
| histToolFromFile | 34873 | 15 | — | 0550-export.js |
| histKeyExpr | 34889 | 1 | — | 0550-export.js |
| histFromComma | 34891 | 7 | — | 0550-export.js |
| histFromFile | 34902 | 6 | — | 0550-export.js |
| histExprFromFile | 34911 | 4 | — | 0550-export.js |
| histMinute | 34917 | 1 | — | 0550-export.js |
| histFileSame | 34930 | 23 | — | 0550-export.js |
| histAnswerKey | 34956 | 6 | — | 0550-export.js |
| histSameLine | 34965 | 2 | — | 0550-export.js |
| renumberRead | 34971 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34986 | 6 | — | 0550-export.js |
| parseHistoryFile | 34993 | 91 | — | 0550-export.js |
| histCsvKey | 35109 | 1 | — | 0550-export.js |
| readHistoryFile | 35118 | 85 | histPinned | 0550-export.js |
| historyFileText | 35207 | 1 | — | 0550-export.js |
| exportHistory | 35210 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35241 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35246 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35254 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35264 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35270 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35279 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35297 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35327 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35350 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35357 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35392 | 7 | — | 0570-back-pause.js |
| resetKeys | 35403 | 5 | — | 0570-back-pause.js |
| resetSheet | 35408 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35433 | 12 | — | 0570-back-pause.js |
| undoReady | 35447 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35451 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35453 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35456 | 7 | — | 0570-back-pause.js |
| resetAll | 35463 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35493 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35502 | 23 | — | 0570-back-pause.js |
| defsOf | 35525 | 1 | — | 0570-back-pause.js |
| namesGone | 35527 | 10 | — | 0570-back-pause.js |
| putBackLater | 35540 | 7 | — | 0570-back-pause.js |
| lostSheet | 35549 | 10 | — | 0570-back-pause.js |
| resetUndo | 35559 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35620 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35629 | 4 | — | 0570-back-pause.js |
| plainObj | 35633 | 1 | — | 0570-back-pause.js |
| keptInner | 35635 | 1 | — | 0570-back-pause.js |
| nameOk | 35637 | 1 | — | 0570-back-pause.js |
| textOk | 35638 | 1 | — | 0570-back-pause.js |
| defVarOk | 35639 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35640 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35643 | 2 | — | 0570-back-pause.js |
| backupValue | 35646 | 56 | — | 0570-back-pause.js |
| backupCheck | 35705 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35754 | 4 | — | 0570-back-pause.js |
| utf8Size | 35779 | 10 | — | 0570-back-pause.js |
| megabytes | 35789 | 1 | — | 0570-back-pause.js |
| groupedInt | 35790 | 1 | — | 0570-back-pause.js |
| backupOver | 35792 | 35 | — | 0570-back-pause.js |
| backupData | 35828 | 24 | — | 0570-back-pause.js |
| backupExport | 35852 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35889 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35903 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35921 | 13 | — | 0570-back-pause.js |
| backupArrived | 35935 | 7 | — | 0570-back-pause.js |
| backupSheet | 35943 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35973 | 1 | — | 0570-back-pause.js |
| defineEach | 35975 | 12 | — | 0570-back-pause.js |
| backupApply | 35987 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36036 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36037 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36070 | 3 | — | 0580-boot.js |
| activeSkin | 36073 | 1 | — | 0580-boot.js |
| skinFace | 36075 | 6 | — | 0580-boot.js |
| openSettingAt | 36082 | 8 | — | 0580-boot.js |
| openThemes | 36091 | 5 | — | 0580-boot.js |
| closeSkinTip | 36101 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36102 | 21 | skinTip | 0580-boot.js |
| tellBars | 36126 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36136 | 7 | — | 0580-boot.js |
| addKeyHint | 36144 | 4 | — | 0580-boot.js |
| syncKeyHints | 36148 | 6 | — | 0580-boot.js |
| fitKeyHints | 36156 | 13 | — | 0580-boot.js |
| applyTheme | 36170 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36201 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36225 | 20 | — | 0580-boot.js |
| chooseLanguage | 36248 | 5 | — | 0580-boot.js |
| langAutoLabel | 36254 | 5 | — | 0580-boot.js |
| langAutoNote | 36259 | 1 | — | 0580-boot.js |
| setLanguage | 36260 | 25 | — | 0580-boot.js |
| boot | 36309 | 28 | — | 0580-boot.js |
| startupMark | 36342 | 8 | — | 0580-boot.js |
| startEngine | 36350 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
