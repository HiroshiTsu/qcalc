# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,396、ページの関数の一番上の関数 1,591、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22636 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30434 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29466 | 668 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24021 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22380 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5129 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27325 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25447 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16192 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33896 | 202 | settings | 0520-settings.js |
| openPlot | 13312 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21466 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24665 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32167 | 193 | tools | 0480-tools-1.js |
| openWhole | 8790 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18785 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20459 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19550 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16415 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21258 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31171 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 29066 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11096 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25754 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31925 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16980 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15937 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15692 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13989 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20932 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11258 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1559 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2550 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27558 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1433 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10530 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1566 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2056 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2291 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25927 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7927 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2515 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26055 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29339 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1563 | 46 | 2 | keepLine, releaseKept |
| histSel | 1541 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1568 | 7 | 2 | liveCell, liveCellOff |
| page | 1850 | 7 | 2 | setPage, settingsChanged |
| sugData | 12169 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36024 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1541 | 4 | 2 | closeNews, showNews |
| memory | 1543 | 4 | 2 | memAdd, memOp |
| fromBand | 1569 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5106 | 3 | 2 | commit, commitWork |
| stopping | 5106 | 3 | 2 | commit, commitWork |
| skinTip | 36089 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1541 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1568 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1639 | 2 | 2 | autoFold, foldKeys |
| refitT | 666 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 747 | 1 | 2 | openSettings, saveSettings |
| livePending | 1567 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5106 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11629 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12169 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34713 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26770 | 4 | 1 | digitsMark |
| histReveal | 1572 | 3 | 1 | revealHistLine |
| pinch | 1699 | 3 | 1 | bindPinch |
| engineName | 34226 | 3 | 1 | startEngine |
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
| setItems | 12807 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12847 | 1 | — | 0190-sliders.js |
| sliderLetters | 12849 | 13 | — | 0190-sliders.js |
| withSliders | 12863 | 4 | — | 0190-sliders.js |
| sliderOf | 12870 | 9 | — | 0190-sliders.js |
| sliderSet | 12879 | 5 | — | 0190-sliders.js |
| sliderNum | 12885 | 5 | — | 0190-sliders.js |
| sliderValues | 12890 | 5 | — | 0190-sliders.js |
| sliderShown | 12895 | 1 | — | 0190-sliders.js |
| sliderBox | 12898 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13024 | 22 | — | 0190-sliders.js |
| sliderGif | 13048 | 39 | — | 0190-sliders.js |
| frameWithBand | 13088 | 12 | — | 0190-sliders.js |
| closedCurve | 13102 | 6 | — | 0190-sliders.js |
| selfCrossings | 13114 | 35 | — | 0190-sliders.js |
| crossesItself | 13149 | 38 | — | 0190-sliders.js |
| overlapShare | 13190 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13226 | 1 | — | 0190-sliders.js |
| curveValue | 13227 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13241 | 23 | — | 0190-sliders.js |
| computeCurves | 13264 | 9 | — | 0190-sliders.js |
| curvesBox | 13274 | 8 | — | 0190-sliders.js |
| drawCurves | 13282 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13302 | 10 | — | 0190-sliders.js |
| openPlot | 13312 | 197 | — | 0190-sliders.js |
| openPlotWith | 13517 | 30 | — | 0190-sliders.js |
| askEngine | 13553 | 4 | — | 0190-sliders.js |
| numValue | 13561 | 4 | — | 0190-sliders.js |
| exactText | 13566 | 4 | — | 0190-sliders.js |
| applyPending | 13571 | 45 | — | 0190-sliders.js |
| compute | 13616 | 92 | — | 0190-sliders.js |
| autoView | 13708 | 50 | — | 0190-sliders.js |
| ctlRoom | 13759 | 4 | — | 0190-sliders.js |
| withoutRoom | 13764 | 5 | — | 0190-sliders.js |
| gifRoom | 13770 | 5 | — | 0190-sliders.js |
| niceStep | 13775 | 6 | — | 0190-sliders.js |
| engineNum | 13782 | 3 | — | 0190-sliders.js |
| fmt | 13786 | 7 | — | 0190-sliders.js |
| gridValues | 13795 | 8 | — | 0190-sliders.js |
| viewOk | 13804 | 4 | — | 0190-sliders.js |
| draw | 13808 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13919 | 27 | — | 0190-sliders.js |
| shortValue | 13948 | 10 | — | 0190-sliders.js |
| zoom | 13958 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13989 | 134 | — | 0190-sliders.js |
| showPoint | 14123 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14149 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14198 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14199 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14204 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14220 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14224 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14225 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14240 | 27 | — | 0200-calculus-in-the-2d.js |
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
| computeSections | 15857 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15937 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16081 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16113 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16126 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16142 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16143 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16145 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16157 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16170 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16177 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16181 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16192 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16398 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16415 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16581 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16599 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16602 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16626 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16646 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16653 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16678 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16691 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16757 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16871 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16906 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16919 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16949 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16971 | 1 | — | 0260-volume.js |
| shapeTo3d | 16973 | 7 | — | 0260-volume.js |
| buildVolume3d | 16980 | 143 | — | 0260-volume.js |
| volumeAuto | 17125 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17137 | 6 | — | 0260-volume.js |
| drawSphere | 17145 | 25 | — | 0260-volume.js |
| clearVolume | 17171 | 8 | — | 0260-volume.js |
| setVolumeShade | 17181 | 15 | — | 0260-volume.js |
| solidNow | 17204 | 7 | — | 0260-volume.js |
| showSolidValues | 17211 | 17 | — | 0260-volume.js |
| solidRefresh | 17229 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17234 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17241 | 30 | — | 0260-volume.js |
| volumeSetup | 17272 | 10 | — | 0260-volume.js |
| realRegion | 17292 | 10 | — | 0260-volume.js |
| findRealRegion | 17302 | 58 | — | 0260-volume.js |
| signChanges | 17361 | 9 | — | 0260-volume.js |
| polar | 17370 | 1 | — | 0260-volume.js |
| regionExpr | 17373 | 6 | — | 0260-volume.js |
| regionNumeric | 17381 | 10 | — | 0260-volume.js |
| regionDigits | 17392 | 1 | — | 0260-volume.js |
| regionExact | 17398 | 1 | — | 0260-volume.js |
| regionIntegral | 17401 | 9 | — | 0260-volume.js |
| aboutValue | 17411 | 1 | — | 0260-volume.js |
| computeVolume | 17414 | 32 | — | 0260-volume.js |
| encOffer | 17449 | 9 | — | 0260-volume.js |
| computeSurface | 17460 | 64 | — | 0260-volume.js |
| encD | 17547 | 1 | — | 0260-volume.js |
| encGrid | 17549 | 5 | — | 0260-volume.js |
| encParts | 17555 | 22 | — | 0260-volume.js |
| encEdge | 17579 | 14 | — | 0260-volume.js |
| nearSimples | 17594 | 12 | — | 0260-volume.js |
| nearSimple | 17606 | 1 | — | 0260-volume.js |
| shiftSq | 17608 | 1 | — | 0260-volume.js |
| encValues | 17610 | 1 | — | 0260-volume.js |
| encRound | 17612 | 39 | — | 0260-volume.js |
| encRect | 17653 | 33 | — | 0260-volume.js |
| encSum | 17688 | 28 | — | 0260-volume.js |
| encNumeric | 17718 | 6 | — | 0260-volume.js |
| encText | 17725 | 12 | — | 0260-volume.js |
| encExpr | 17739 | 13 | — | 0260-volume.js |
| encIntegral | 17754 | 20 | — | 0260-volume.js |
| encRegion | 17777 | 34 | — | 0260-volume.js |
| computeEnclosed | 17812 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17902 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17903 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17916 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17928 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17949 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17951 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18050 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18122 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18139 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18139 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18141 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18148 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18163 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18171 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18177 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18211 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18221 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18233 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18317 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18323 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18332 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18405 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18407 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18416 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18441 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18472 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18538 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18558 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18571 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18582 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18583 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18589 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18639 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18640 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18646 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18670 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18679 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18710 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18717 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18720 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18727 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18745 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18749 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18772 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18779 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18784 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18785 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18968 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18981 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19031 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19039 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19055 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19089 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19107 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19108 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19115 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19121 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19133 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19138 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19153 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19172 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19193 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19243 | 10 | — | 0290-3d-plot-1.js |
| labText | 19254 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19257 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19258 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19269 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19284 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19289 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19308 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19323 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19352 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19354 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19356 | 1 | — | 0290-3d-plot-1.js |
| digits | 19358 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19368 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19372 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19379 | 29 | — | 0290-3d-plot-1.js |
| digText | 19409 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19418 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19420 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19422 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19426 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19438 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19518 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19527 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19543 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19550 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19719 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19746 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19775 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19796 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19808 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19821 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19834 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19894 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19897 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19926 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20004 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20035 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20077 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20123 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20130 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20136 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20145 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20150 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20156 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20157 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20158 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20162 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20163 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20164 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20172 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20224 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20248 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20305 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20335 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20366 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20390 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20397 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20452 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20459 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20670 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20689 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20732 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20735 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20736 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20738 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20742 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20748 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20863 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20912 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20932 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21067 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21080 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21137 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21258 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21423 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21466 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21666 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21687 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21689 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21700 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21719 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21750 | 1 | — | 0310-3d-plot-3.js |
| pp | 21752 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21755 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21762 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21772 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21779 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21817 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21857 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21865 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21872 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21902 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21904 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21911 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21928 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21942 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22017 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22132 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22202 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22231 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22284 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22309 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22368 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22380 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22632 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22636 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23419 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23432 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23453 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23484 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23704 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23705 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23707 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23716 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23717 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23719 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23722 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23723 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23729 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23740 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23741 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23754 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23787 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23801 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23821 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23844 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23868 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23889 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23904 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23924 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23949 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23959 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23982 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 23995 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24021 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24550 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24556 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24558 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24577 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24635 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24639 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24645 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24653 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24665 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24867 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24870 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24873 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24874 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24875 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24901 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24908 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24920 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24929 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24949 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24972 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24978 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24982 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25001 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25039 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25083 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25117 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25119 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25120 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25126 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25128 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25140 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25153 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25165 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25176 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25195 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25208 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25230 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25237 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25249 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25254 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25299 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25327 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25342 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25379 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25447 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25658 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25683 | 14 | — | 0380-user-definitions.js |
| noteNames | 25698 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25714 | 26 | — | 0380-user-definitions.js |
| renameDef | 25744 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25753 | 1 | — | 0380-user-definitions.js |
| openDefs | 25754 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25901 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25909 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25928 | 9 | — | 0390-exchange-rates.js |
| openRates | 25937 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25971 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25981 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25982 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25991 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26002 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26012 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26056 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26077 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26089 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26102 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26115 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26116 | 28 | — | 0400-history-search-selection.js |
| selKey | 26149 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26150 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26174 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26199 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26207 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26235 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26243 | 12 | — | 0400-history-search-selection.js |
| selMore | 26255 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26328 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26333 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26345 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26346 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26362 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26371 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26396 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26421 | 12 | — | 0410-memory-keys.js |
| showMemory | 26433 | 6 | — | 0410-memory-keys.js |
| memOp | 26445 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26462 | 3 | — | 0410-memory-keys.js |
| memAdd | 26465 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26515 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26532 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26542 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26548 | 5 | — | 0420-what-is-new.js |
| closeNews | 26555 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26556 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26601 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26624 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26625 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26628 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26639 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26641 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26670 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26680 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26685 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26694 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26744 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26746 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26762 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26771 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26780 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26798 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26820 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26838 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26847 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26864 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26867 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26873 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26882 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26892 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26903 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26926 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26947 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26948 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26962 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26968 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26974 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26989 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27093 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27100 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27128 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27134 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27143 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27150 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27159 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27164 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27169 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27170 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27171 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27180 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27185 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27196 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27203 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27227 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27230 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27247 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27278 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27285 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27288 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27291 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27295 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27306 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27325 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27543 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27561 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27563 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27571 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27574 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27583 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27590 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27597 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27625 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27626 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27630 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27642 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27656 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27718 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27751 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27840 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27853 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27886 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27949 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27951 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27987 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27994 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27996 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27997 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27999 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27999 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28000 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28002 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28004 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28005 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28008 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28012 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28012 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28014 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28015 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28016 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28018 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28020 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28033 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28039 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28042 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28043 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28047 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28108 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28118 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28128 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28231 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28306 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28356 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28429 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28469 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28474 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28480 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28538 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28545 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28547 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28567 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28568 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28569 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28571 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28574 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28575 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28621 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28636 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28640 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28646 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28652 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28698 | 1 | — | 0450-conversion.js |
| fuelFrom | 28699 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28702 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28721 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28723 | 5 | — | 0460-statistics-1.js |
| statNum | 28729 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28744 | 5 | — | 0460-statistics-1.js |
| statVal | 28753 | 4 | — | 0460-statistics-1.js |
| statPlain | 28765 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28776 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28788 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28800 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28813 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28820 | 4 | — | 0460-statistics-1.js |
| statMedian | 28830 | 1 | — | 0460-statistics-1.js |
| statSum | 28834 | 5 | — | 0460-statistics-1.js |
| statOne | 28840 | 17 | — | 0460-statistics-1.js |
| allSame | 28860 | 1 | — | 0460-statistics-1.js |
| statLine | 28863 | 17 | — | 0460-statistics-1.js |
| statR2 | 28882 | 10 | — | 0460-statistics-1.js |
| statModels | 28893 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29012 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29022 | 14 | — | 0460-statistics-1.js |
| slipKey | 29064 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29066 | 155 | — | 0460-statistics-1.js |
| importDecode | 29236 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29253 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29274 | 7 | — | 0460-statistics-1.js |
| importParse | 29282 | 33 | — | 0460-statistics-1.js |
| importFailText | 29315 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29326 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29341 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29416 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29440 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29446 | 2 | — | 0460-statistics-1.js |
| noteWord | 29450 | 1 | — | 0460-statistics-1.js |
| noteUses | 29452 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29466 | 668 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30139 | 9 | — | 0460-statistics-1.js |
| DISTS | 30149 | 7 | — | 0460-statistics-1.js |
| distCheck | 30158 | 7 | — | 0460-statistics-1.js |
| distPdf | 30166 | 14 | — | 0460-statistics-1.js |
| distMoments | 30201 | 7 | — | 0470-statistics-2.js |
| distRange | 30208 | 8 | — | 0470-statistics-2.js |
| distExpr | 30222 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30239 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30282 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30310 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30326 | 8 | — | 0470-statistics-2.js |
| tickNum | 30334 | 1 | — | 0470-statistics-2.js |
| binStep | 30338 | 10 | — | 0470-statistics-2.js |
| statPoly | 30349 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30370 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30372 | 1 | — | 0470-statistics-2.js |
| statsNow | 30378 | 1 | — | 0470-statistics-2.js |
| statsWith | 30385 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30397 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30420 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30434 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31171 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31536 | 1 | — | 0480-tools-1.js |
| toolMatches | 31537 | 6 | — | 0480-tools-1.js |
| toolTexts | 31548 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31561 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31570 | 4 | — | 0480-tools-1.js |
| toolMoment | 31579 | 1 | — | 0480-tools-1.js |
| toolCopy | 31580 | 1 | — | 0480-tools-1.js |
| toolKeep | 31581 | 1 | — | 0480-tools-1.js |
| toolMemo | 31583 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31584 | 1 | — | 0480-tools-1.js |
| itApi | 31585 | 8 | — | 0480-tools-1.js |
| loadCAD | 31594 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31600 | 4 | — | 0480-tools-1.js |
| cadApi | 31604 | 12 | — | 0480-tools-1.js |
| openCAD | 31616 | 4 | — | 0480-tools-1.js |
| pickCad | 31622 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31647 | 8 | — | 0480-tools-1.js |
| cadArrived | 31655 | 26 | — | 0480-tools-1.js |
| loadAR | 31682 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31685 | 4 | — | 0480-tools-1.js |
| arApi | 31691 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31698 | 3 | — | 0480-tools-1.js |
| loadTech | 31704 | 4 | — | 0480-tools-1.js |
| jsonOf | 31708 | 1 | — | 0480-tools-1.js |
| techApi | 31709 | 23 | — | 0480-tools-1.js |
| openTech | 31732 | 3 | — | 0480-tools-1.js |
| addToolLine | 31737 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31751 | 1 | — | 0480-tools-1.js |
| itKindOf | 31756 | 15 | — | 0480-tools-1.js |
| itWork | 31771 | 4 | — | 0480-tools-1.js |
| itPreview | 31776 | 8 | — | 0480-tools-1.js |
| itCommit | 31785 | 8 | — | 0480-tools-1.js |
| updateItBand | 31796 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31812 | 3 | — | 0480-tools-1.js |
| useTool | 31815 | 11 | — | 0480-tools-1.js |
| toolRow | 31826 | 5 | — | 0480-tools-1.js |
| openTools | 31831 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31897 | 2 | — | 0480-tools-1.js |
| PV | 31900 | 23 | — | 0480-tools-1.js |
| PHYS | 31925 | 144 | — | 0480-tools-1.js |
| sigDigits | 32070 | 8 | — | 0480-tools-1.js |
| sigRound | 32080 | 13 | — | 0480-tools-1.js |
| unitShow | 32094 | 1 | — | 0480-tools-1.js |
| supNum | 32095 | 1 | — | 0480-tools-1.js |
| unitDim | 32098 | 8 | — | 0480-tools-1.js |
| physValue | 32108 | 11 | — | 0480-tools-1.js |
| physParse | 32120 | 6 | — | 0480-tools-1.js |
| physSolve | 32127 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32167 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32368 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32369 | 1 | — | 0480-tools-1.js |
| prRng | 32372 | 5 | — | 0480-tools-1.js |
| prGcd | 32377 | 1 | — | 0480-tools-1.js |
| prQ | 32378 | 1 | — | 0480-tools-1.js |
| prQtext | 32379 | 1 | — | 0480-tools-1.js |
| prPoly | 32382 | 9 | — | 0480-tools-1.js |
| prMake | 32392 | 75 | — | 0480-tools-1.js |
| prSteps | 32468 | 1 | — | 0480-tools-1.js |
| prAsk | 32469 | 6 | — | 0480-tools-1.js |
| prAnswer | 32476 | 8 | — | 0480-tools-1.js |
| prParts | 32485 | 7 | — | 0480-tools-1.js |
| prJudge | 32493 | 23 | — | 0480-tools-1.js |
| prHint | 32517 | 11 | — | 0480-tools-1.js |
| prRedo | 32528 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32529 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32530 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32534 | 2 | — | 0480-tools-1.js |
| prIsIT | 32536 | 1 | — | 0480-tools-1.js |
| prSub | 32537 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32538 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32539 | 76 | — | 0480-tools-1.js |
| prAskIT | 32615 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32641 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32653 | 18 | — | 0480-tools-1.js |
| prHintIT | 32672 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32700 | 32 | — | 0480-tools-1.js |
| itGoName | 32848 | 6 | — | 0490-tools-2.js |
| itGo | 32854 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32859 | 23 | — | 0490-tools-2.js |
| openITIndex | 32882 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32896 | 13 | — | 0490-tools-2.js |
| prPrint | 32909 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32919 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33029 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33113 | 1 | — | 0490-tools-2.js |
| cardOf | 33122 | 1 | — | 0490-tools-2.js |
| levelName | 33123 | 1 | — | 0490-tools-2.js |
| openLearn | 33124 | 30 | — | 0490-tools-2.js |
| cardGraph | 33155 | 34 | — | 0490-tools-2.js |
| cardExample | 33192 | 18 | — | 0490-tools-2.js |
| cardSection | 33210 | 1 | — | 0490-tools-2.js |
| symLearned | 33227 | 1 | — | 0490-tools-2.js |
| symDictInto | 33228 | 26 | — | 0490-tools-2.js |
| symExample | 33256 | 5 | — | 0490-tools-2.js |
| symSlider | 33262 | 25 | — | 0490-tools-2.js |
| openSymCard | 33288 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33315 | 33 | — | 0490-tools-2.js |
| openCard | 33349 | 34 | — | 0490-tools-2.js |
| autoArgs | 33384 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33394 | 27 | — | 0490-tools-2.js |
| keyWhere | 33425 | 8 | — | 0490-tools-2.js |
| howShown | 33433 | 1 | — | 0490-tools-2.js |
| howGo | 33434 | 1 | — | 0490-tools-2.js |
| howRow | 33435 | 9 | — | 0490-tools-2.js |
| cardForLine | 33445 | 24 | — | 0490-tools-2.js |
| cardKeys | 33470 | 1 | — | 0490-tools-2.js |
| cardHow | 33475 | 7 | — | 0490-tools-2.js |
| lsE | 33483 | 1 | — | 0490-tools-2.js |
| lsS | 33484 | 1 | — | 0490-tools-2.js |
| lessonFill | 33495 | 10 | — | 0490-tools-2.js |
| prHow | 33506 | 1 | — | 0490-tools-2.js |
| unitSheet | 33509 | 10 | — | 0490-tools-2.js |
| newestLine | 33522 | 1 | — | 0490-tools-2.js |
| openToolId | 33523 | 1 | — | 0490-tools-2.js |
| open3dTry | 33524 | 7 | — | 0490-tools-2.js |
| needLine | 33531 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33532 | 36 | — | 0490-tools-2.js |
| openAppCard | 33568 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33587 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33592 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33600 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33612 | 8 | — | 0500-lists.js |
| openLists | 33620 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33630 | 45 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33692 | 2 | — | 0510-result-actions.js |
| copyActs | 33694 | 1 | — | 0510-result-actions.js |
| valueSheet | 33695 | 6 | — | 0510-result-actions.js |
| resultSheet | 33703 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33717 | 7 | — | 0510-result-actions.js |
| keepResult | 33729 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33896 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34098 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34135 | 10 | — | 0520-settings.js |
| fitBar | 34151 | 8 | — | 0520-settings.js |
| fitEntry | 34169 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34185 | 10 | — | 0520-settings.js |
| precisionSheet | 34196 | 14 | — | 0520-settings.js |
| cycle | 34210 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34236 | 5 | — | 0530-about.js |
| shareApp | 34242 | 6 | — | 0530-about.js |
| sendFeedback | 34250 | 9 | — | 0530-about.js |
| openAbout | 34259 | 51 | — | 0530-about.js |
| loadLicenses | 34311 | 10 | — | 0530-about.js |
| openLicenses | 34321 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34351 | 1 | — | 0540-pro.js |
| proPrompt | 34357 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34394 | 5 | — | 0540-pro.js |
| openTerms | 34402 | 1 | — | 0540-pro.js |
| cautionLine | 34408 | 4 | — | 0540-pro.js |
| joinSentences | 34413 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34418 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34430 | 1 | — | 0540-pro.js |
| PRO_LINE | 34432 | 24 | — | 0540-pro.js |
| PRO_INFO | 34457 | 32 | — | 0540-pro.js |
| proFeatures | 34493 | 7 | — | 0540-pro.js |
| proIco | 34523 | 6 | — | 0540-pro.js |
| freeFeatures | 34530 | 6 | — | 0540-pro.js |
| openPro | 34536 | 7 | — | 0540-pro.js |
| proStrip | 34547 | 18 | — | 0540-pro.js |
| fillPro | 34565 | 78 | — | 0540-pro.js |
| buyPro | 34643 | 4 | — | 0540-pro.js |
| restorePro | 34647 | 5 | — | 0540-pro.js |
| proChanged | 34653 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34669 | 30 | — | 0550-export.js |
| plainNumber | 34704 | 4 | — | 0550-export.js |
| clearHistImport | 34716 | 4 | histImport | 0550-export.js |
| importHistory | 34720 | 6 | histImport | 0550-export.js |
| csvContext | 34741 | 6 | — | 0550-export.js |
| readContext | 34747 | 13 | — | 0550-export.js |
| mapSnapshot | 34760 | 1 | — | 0550-export.js |
| fitFormOk | 34765 | 1 | — | 0550-export.js |
| histArith | 34771 | 28 | — | 0550-export.js |
| histValueOk | 34799 | 1 | — | 0550-export.js |
| histDec | 34807 | 1 | — | 0550-export.js |
| histKindCell | 34815 | 1 | — | 0550-export.js |
| histValueCell | 34822 | 1 | — | 0550-export.js |
| histSolFits | 34825 | 9 | — | 0550-export.js |
| histValueFits | 34837 | 21 | — | 0550-export.js |
| histToolFromFile | 34862 | 15 | — | 0550-export.js |
| histKeyExpr | 34878 | 1 | — | 0550-export.js |
| histFromComma | 34880 | 7 | — | 0550-export.js |
| histFromFile | 34891 | 6 | — | 0550-export.js |
| histExprFromFile | 34900 | 4 | — | 0550-export.js |
| histMinute | 34906 | 1 | — | 0550-export.js |
| histFileSame | 34919 | 23 | — | 0550-export.js |
| histAnswerKey | 34945 | 6 | — | 0550-export.js |
| histSameLine | 34954 | 2 | — | 0550-export.js |
| renumberRead | 34960 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34975 | 6 | — | 0550-export.js |
| parseHistoryFile | 34982 | 91 | — | 0550-export.js |
| histCsvKey | 35098 | 1 | — | 0550-export.js |
| readHistoryFile | 35107 | 85 | histPinned | 0550-export.js |
| historyFileText | 35196 | 1 | — | 0550-export.js |
| exportHistory | 35199 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35230 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35235 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35243 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35253 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35259 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35268 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35286 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35316 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35339 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35346 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35381 | 7 | — | 0570-back-pause.js |
| resetKeys | 35392 | 5 | — | 0570-back-pause.js |
| resetSheet | 35397 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35422 | 12 | — | 0570-back-pause.js |
| undoReady | 35436 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35440 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35442 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35445 | 7 | — | 0570-back-pause.js |
| resetAll | 35452 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35482 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35491 | 23 | — | 0570-back-pause.js |
| defsOf | 35514 | 1 | — | 0570-back-pause.js |
| namesGone | 35516 | 10 | — | 0570-back-pause.js |
| putBackLater | 35529 | 7 | — | 0570-back-pause.js |
| lostSheet | 35538 | 10 | — | 0570-back-pause.js |
| resetUndo | 35548 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35609 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35618 | 4 | — | 0570-back-pause.js |
| plainObj | 35622 | 1 | — | 0570-back-pause.js |
| keptInner | 35624 | 1 | — | 0570-back-pause.js |
| nameOk | 35626 | 1 | — | 0570-back-pause.js |
| textOk | 35627 | 1 | — | 0570-back-pause.js |
| defVarOk | 35628 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35629 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35632 | 2 | — | 0570-back-pause.js |
| backupValue | 35635 | 56 | — | 0570-back-pause.js |
| backupCheck | 35694 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35743 | 4 | — | 0570-back-pause.js |
| utf8Size | 35768 | 10 | — | 0570-back-pause.js |
| megabytes | 35778 | 1 | — | 0570-back-pause.js |
| groupedInt | 35779 | 1 | — | 0570-back-pause.js |
| backupOver | 35781 | 35 | — | 0570-back-pause.js |
| backupData | 35817 | 24 | — | 0570-back-pause.js |
| backupExport | 35841 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35878 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35892 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35910 | 13 | — | 0570-back-pause.js |
| backupArrived | 35924 | 7 | — | 0570-back-pause.js |
| backupSheet | 35932 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35962 | 1 | — | 0570-back-pause.js |
| defineEach | 35964 | 12 | — | 0570-back-pause.js |
| backupApply | 35976 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36025 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36026 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36059 | 3 | — | 0580-boot.js |
| activeSkin | 36062 | 1 | — | 0580-boot.js |
| skinFace | 36064 | 6 | — | 0580-boot.js |
| openSettingAt | 36071 | 8 | — | 0580-boot.js |
| openThemes | 36080 | 5 | — | 0580-boot.js |
| closeSkinTip | 36090 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36091 | 21 | skinTip | 0580-boot.js |
| tellBars | 36115 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36125 | 7 | — | 0580-boot.js |
| addKeyHint | 36133 | 4 | — | 0580-boot.js |
| syncKeyHints | 36137 | 6 | — | 0580-boot.js |
| fitKeyHints | 36145 | 13 | — | 0580-boot.js |
| applyTheme | 36159 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36190 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36214 | 20 | — | 0580-boot.js |
| chooseLanguage | 36237 | 5 | — | 0580-boot.js |
| langAutoLabel | 36243 | 5 | — | 0580-boot.js |
| langAutoNote | 36248 | 1 | — | 0580-boot.js |
| setLanguage | 36249 | 25 | — | 0580-boot.js |
| boot | 36298 | 28 | — | 0580-boot.js |
| startupMark | 36331 | 8 | — | 0580-boot.js |
| startEngine | 36339 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
