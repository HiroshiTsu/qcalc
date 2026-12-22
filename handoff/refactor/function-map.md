# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,406、ページの関数の一番上の関数 1,591、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22644 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30444 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29476 | 668 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24029 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22388 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5129 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27335 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25455 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16200 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33906 | 202 | settings | 0520-settings.js |
| openPlot | 13318 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21474 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24673 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32177 | 193 | tools | 0480-tools-1.js |
| openWhole | 8790 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18793 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20467 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19558 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16423 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21266 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31181 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 29076 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11096 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25764 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31935 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16988 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15945 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15700 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13995 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20940 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11258 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1559 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2550 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27568 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1433 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10530 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1566 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2056 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2291 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25937 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7927 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2515 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26065 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29349 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1563 | 46 | 2 | keepLine, releaseKept |
| histSel | 1541 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1568 | 7 | 2 | liveCell, liveCellOff |
| page | 1850 | 7 | 2 | setPage, settingsChanged |
| sugData | 12169 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36034 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1541 | 4 | 2 | closeNews, showNews |
| memory | 1543 | 4 | 2 | memAdd, memOp |
| fromBand | 1569 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5106 | 3 | 2 | commit, commitWork |
| stopping | 5106 | 3 | 2 | commit, commitWork |
| skinTip | 36099 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1541 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1568 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1639 | 2 | 2 | autoFold, foldKeys |
| refitT | 666 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 747 | 1 | 2 | openSettings, saveSettings |
| livePending | 1567 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5106 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11629 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12169 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34723 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26780 | 4 | 1 | digitsMark |
| histReveal | 1572 | 3 | 1 | revealHistLine |
| pinch | 1699 | 3 | 1 | bindPinch |
| engineName | 34236 | 3 | 1 | startEngine |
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
| sliderNum | 12886 | 5 | — | 0190-sliders.js |
| sliderValues | 12891 | 5 | — | 0190-sliders.js |
| sliderShown | 12896 | 1 | — | 0190-sliders.js |
| sliderBox | 12899 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13025 | 22 | — | 0190-sliders.js |
| sliderGif | 13049 | 39 | — | 0190-sliders.js |
| frameWithBand | 13089 | 12 | — | 0190-sliders.js |
| closedCurve | 13103 | 6 | — | 0190-sliders.js |
| selfCrossings | 13115 | 35 | — | 0190-sliders.js |
| crossesItself | 13150 | 38 | — | 0190-sliders.js |
| overlapShare | 13191 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13227 | 1 | — | 0190-sliders.js |
| curveValue | 13228 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13244 | 23 | — | 0190-sliders.js |
| computeCurves | 13267 | 12 | — | 0190-sliders.js |
| curvesBox | 13280 | 8 | — | 0190-sliders.js |
| drawCurves | 13288 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13308 | 10 | — | 0190-sliders.js |
| openPlot | 13318 | 197 | — | 0190-sliders.js |
| openPlotWith | 13523 | 30 | — | 0190-sliders.js |
| askEngine | 13559 | 4 | — | 0190-sliders.js |
| numValue | 13567 | 4 | — | 0190-sliders.js |
| exactText | 13572 | 4 | — | 0190-sliders.js |
| applyPending | 13577 | 45 | — | 0190-sliders.js |
| compute | 13622 | 92 | — | 0190-sliders.js |
| autoView | 13714 | 50 | — | 0190-sliders.js |
| ctlRoom | 13765 | 4 | — | 0190-sliders.js |
| withoutRoom | 13770 | 5 | — | 0190-sliders.js |
| gifRoom | 13776 | 5 | — | 0190-sliders.js |
| niceStep | 13781 | 6 | — | 0190-sliders.js |
| engineNum | 13788 | 3 | — | 0190-sliders.js |
| fmt | 13792 | 7 | — | 0190-sliders.js |
| gridValues | 13801 | 8 | — | 0190-sliders.js |
| viewOk | 13810 | 4 | — | 0190-sliders.js |
| draw | 13814 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13925 | 27 | — | 0190-sliders.js |
| shortValue | 13954 | 10 | — | 0190-sliders.js |
| zoom | 13964 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13995 | 134 | — | 0190-sliders.js |
| showPoint | 14129 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14155 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14204 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14205 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14210 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14226 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14230 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14231 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14246 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14275 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14285 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14306 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14358 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14362 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14363 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14365 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14374 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14385 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14396 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14407 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14432 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14447 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14468 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14475 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14482 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14501 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14519 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14521 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14534 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14561 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14563 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14568 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14581 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14589 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14591 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14610 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14633 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14639 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14647 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14666 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14697 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14709 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14722 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14724 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14729 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14735 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14736 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14738 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14739 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14746 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14764 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14791 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14859 | 56 | — | 0230-area.js |
| syncAreaBox | 14916 | 8 | — | 0230-area.js |
| setAreaOpen | 14926 | 11 | — | 0230-area.js |
| revToggled | 14939 | 11 | — | 0230-area.js |
| revFailed | 14958 | 6 | — | 0230-area.js |
| revLit | 14964 | 1 | — | 0230-area.js |
| revTo3d | 14965 | 25 | — | 0230-area.js |
| revHint | 14992 | 13 | — | 0230-area.js |
| revReady | 15007 | 7 | — | 0230-area.js |
| buildShapes | 15018 | 27 | — | 0230-area.js |
| buildShapes2d | 15045 | 1 | — | 0230-area.js |
| drawShape2d | 15048 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15059 | 19 | — | 0230-area.js |
| areaG | 15078 | 1 | — | 0230-area.js |
| areaTyped | 15082 | 1 | — | 0230-area.js |
| areaPairChanged | 15083 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15150 | 16 | — | 0230-area.js |
| findCrossings | 15170 | 34 | — | 0230-area.js |
| crossingsOver | 15207 | 12 | — | 0230-area.js |
| niceNumber | 15221 | 14 | — | 0230-area.js |
| short | 15235 | 1 | — | 0230-area.js |
| numberPart | 15237 | 4 | — | 0230-area.js |
| splitRoots | 15242 | 8 | — | 0230-area.js |
| computeArea | 15253 | 10 | — | 0230-area.js |
| areaKey | 15264 | 4 | — | 0230-area.js |
| showAreaMode | 15268 | 7 | — | 0230-area.js |
| setAreaMode | 15275 | 11 | — | 0230-area.js |
| revealArea | 15287 | 9 | — | 0230-area.js |
| computeAreaOnly | 15297 | 75 | — | 0230-area.js |
| seriesY | 15374 | 11 | — | 0230-area.js |
| drawArea | 15385 | 88 | — | 0230-area.js |
| fmtK | 15474 | 5 | — | 0230-area.js |
| revState | 15480 | 4 | — | 0230-area.js |
| revUndoable | 15484 | 12 | — | 0230-area.js |
| revRestore | 15496 | 7 | — | 0230-area.js |
| revOpen | 15504 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15523 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15524 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15526 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15531 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15543 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15546 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15560 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15594 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15601 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15609 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15629 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15639 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15643 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15698 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15700 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15838 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15865 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15945 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16089 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16121 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16134 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16150 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16151 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16153 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16165 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16178 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16185 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16189 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16200 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16406 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16423 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16589 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16607 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16610 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16634 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16654 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16661 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16686 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16699 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16765 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16879 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16914 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16927 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16957 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16979 | 1 | — | 0260-volume.js |
| shapeTo3d | 16981 | 7 | — | 0260-volume.js |
| buildVolume3d | 16988 | 143 | — | 0260-volume.js |
| volumeAuto | 17133 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17145 | 6 | — | 0260-volume.js |
| drawSphere | 17153 | 25 | — | 0260-volume.js |
| clearVolume | 17179 | 8 | — | 0260-volume.js |
| setVolumeShade | 17189 | 15 | — | 0260-volume.js |
| solidNow | 17212 | 7 | — | 0260-volume.js |
| showSolidValues | 17219 | 17 | — | 0260-volume.js |
| solidRefresh | 17237 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17242 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17249 | 30 | — | 0260-volume.js |
| volumeSetup | 17280 | 10 | — | 0260-volume.js |
| realRegion | 17300 | 10 | — | 0260-volume.js |
| findRealRegion | 17310 | 58 | — | 0260-volume.js |
| signChanges | 17369 | 9 | — | 0260-volume.js |
| polar | 17378 | 1 | — | 0260-volume.js |
| regionExpr | 17381 | 6 | — | 0260-volume.js |
| regionNumeric | 17389 | 10 | — | 0260-volume.js |
| regionDigits | 17400 | 1 | — | 0260-volume.js |
| regionExact | 17406 | 1 | — | 0260-volume.js |
| regionIntegral | 17409 | 9 | — | 0260-volume.js |
| aboutValue | 17419 | 1 | — | 0260-volume.js |
| computeVolume | 17422 | 32 | — | 0260-volume.js |
| encOffer | 17457 | 9 | — | 0260-volume.js |
| computeSurface | 17468 | 64 | — | 0260-volume.js |
| encD | 17555 | 1 | — | 0260-volume.js |
| encGrid | 17557 | 5 | — | 0260-volume.js |
| encParts | 17563 | 22 | — | 0260-volume.js |
| encEdge | 17587 | 14 | — | 0260-volume.js |
| nearSimples | 17602 | 12 | — | 0260-volume.js |
| nearSimple | 17614 | 1 | — | 0260-volume.js |
| shiftSq | 17616 | 1 | — | 0260-volume.js |
| encValues | 17618 | 1 | — | 0260-volume.js |
| encRound | 17620 | 39 | — | 0260-volume.js |
| encRect | 17661 | 33 | — | 0260-volume.js |
| encSum | 17696 | 28 | — | 0260-volume.js |
| encNumeric | 17726 | 6 | — | 0260-volume.js |
| encText | 17733 | 12 | — | 0260-volume.js |
| encExpr | 17747 | 13 | — | 0260-volume.js |
| encIntegral | 17762 | 20 | — | 0260-volume.js |
| encRegion | 17785 | 34 | — | 0260-volume.js |
| computeEnclosed | 17820 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17910 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17911 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17924 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17936 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17957 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17959 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18058 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18130 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18147 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18147 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18149 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18156 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18171 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18179 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18185 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18219 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18229 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18241 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18325 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18331 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18340 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18413 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18415 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18424 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18449 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18480 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18546 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18566 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18579 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18590 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18591 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18597 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18647 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18648 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18654 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18678 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18687 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18718 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18725 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18728 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18735 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18753 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18757 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18780 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18787 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18792 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18793 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18976 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18989 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19039 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19047 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19063 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19097 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19115 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19116 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19123 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19129 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19141 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19146 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19161 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19180 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19201 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19251 | 10 | — | 0290-3d-plot-1.js |
| labText | 19262 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19265 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19266 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19277 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19292 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19297 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19316 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19331 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19360 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19362 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19364 | 1 | — | 0290-3d-plot-1.js |
| digits | 19366 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19376 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19380 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19387 | 29 | — | 0290-3d-plot-1.js |
| digText | 19417 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19426 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19428 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19430 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19434 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19446 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19526 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19535 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19551 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19558 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19727 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19754 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19783 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19804 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19816 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19829 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19842 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19902 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19905 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19934 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20012 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20043 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20085 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20131 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20138 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20144 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20153 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20158 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20164 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20165 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20166 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20170 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20171 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20172 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20180 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20232 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20256 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20313 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20343 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20374 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20398 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20405 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20460 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20467 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20678 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20697 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20740 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20743 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20744 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20746 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20750 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20756 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20871 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20920 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20940 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21075 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21088 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21145 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21266 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21431 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21474 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21674 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21695 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21697 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21708 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21727 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21758 | 1 | — | 0310-3d-plot-3.js |
| pp | 21760 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21763 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21770 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21780 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21787 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21825 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21865 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21873 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21880 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21910 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21912 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21919 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21936 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21950 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22025 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22140 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22210 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22239 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22292 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22317 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22376 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22388 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22640 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22644 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23427 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23440 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23461 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23492 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23712 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23713 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23715 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23724 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23725 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23727 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23730 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23731 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23737 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23748 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23749 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23762 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23795 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23809 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23829 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23852 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23876 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23897 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23912 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23932 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23957 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23967 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23990 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24003 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24029 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24558 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24564 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24566 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24585 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24643 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24647 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24653 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24661 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24673 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24875 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24878 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24881 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24882 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24883 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24909 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24916 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24928 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24937 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24957 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24980 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24986 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24990 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25009 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25047 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25091 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25125 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25127 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25128 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25134 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25136 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25148 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25161 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25173 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25184 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25203 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25216 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25238 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25245 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25257 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25262 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25307 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25335 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25350 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25387 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25455 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25668 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25693 | 14 | — | 0380-user-definitions.js |
| noteNames | 25708 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25724 | 26 | — | 0380-user-definitions.js |
| renameDef | 25754 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25763 | 1 | — | 0380-user-definitions.js |
| openDefs | 25764 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25911 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25919 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25938 | 9 | — | 0390-exchange-rates.js |
| openRates | 25947 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25981 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25991 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25992 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26001 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26012 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26022 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26066 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26087 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26099 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26112 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26125 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26126 | 28 | — | 0400-history-search-selection.js |
| selKey | 26159 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26160 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26184 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26209 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26217 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26245 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26253 | 12 | — | 0400-history-search-selection.js |
| selMore | 26265 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26338 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26343 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26355 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26356 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26372 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26381 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26406 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26431 | 12 | — | 0410-memory-keys.js |
| showMemory | 26443 | 6 | — | 0410-memory-keys.js |
| memOp | 26455 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26472 | 3 | — | 0410-memory-keys.js |
| memAdd | 26475 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26525 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26542 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26552 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26558 | 5 | — | 0420-what-is-new.js |
| closeNews | 26565 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26566 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26611 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26634 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26635 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26638 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26649 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26651 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26680 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26690 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26695 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26704 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26754 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26756 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26772 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26781 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26790 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26808 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26830 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26848 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26857 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26874 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26877 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26883 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26892 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26902 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26913 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26936 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26957 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26958 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26972 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26978 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26984 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26999 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27103 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27110 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27138 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27144 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27153 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27160 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27169 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27174 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27179 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27180 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27181 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27190 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27195 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27206 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27213 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27237 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27240 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27257 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27288 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27295 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27298 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27301 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27305 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27316 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27335 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27553 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27571 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27573 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27581 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27584 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27593 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27600 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27607 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27635 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27636 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27640 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27652 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27666 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27728 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27761 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27850 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27863 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27896 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27959 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27961 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27997 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28004 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28006 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28007 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28009 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28009 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28010 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28012 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28014 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28015 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28018 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28022 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28022 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28024 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28025 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28026 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28028 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28030 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28043 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28049 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28052 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28053 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28057 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28118 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28128 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28138 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28241 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28316 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28366 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28439 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28479 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28484 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28490 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28548 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28555 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28557 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28577 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28578 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28579 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28581 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28584 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28585 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28631 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28646 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28650 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28656 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28662 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28708 | 1 | — | 0450-conversion.js |
| fuelFrom | 28709 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28712 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28731 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28733 | 5 | — | 0460-statistics-1.js |
| statNum | 28739 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28754 | 5 | — | 0460-statistics-1.js |
| statVal | 28763 | 4 | — | 0460-statistics-1.js |
| statPlain | 28775 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28786 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28798 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28810 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28823 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28830 | 4 | — | 0460-statistics-1.js |
| statMedian | 28840 | 1 | — | 0460-statistics-1.js |
| statSum | 28844 | 5 | — | 0460-statistics-1.js |
| statOne | 28850 | 17 | — | 0460-statistics-1.js |
| allSame | 28870 | 1 | — | 0460-statistics-1.js |
| statLine | 28873 | 17 | — | 0460-statistics-1.js |
| statR2 | 28892 | 10 | — | 0460-statistics-1.js |
| statModels | 28903 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29022 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29032 | 14 | — | 0460-statistics-1.js |
| slipKey | 29074 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29076 | 155 | — | 0460-statistics-1.js |
| importDecode | 29246 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29263 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29284 | 7 | — | 0460-statistics-1.js |
| importParse | 29292 | 33 | — | 0460-statistics-1.js |
| importFailText | 29325 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29336 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29351 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29426 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29450 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29456 | 2 | — | 0460-statistics-1.js |
| noteWord | 29460 | 1 | — | 0460-statistics-1.js |
| noteUses | 29462 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29476 | 668 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30149 | 9 | — | 0460-statistics-1.js |
| DISTS | 30159 | 7 | — | 0460-statistics-1.js |
| distCheck | 30168 | 7 | — | 0460-statistics-1.js |
| distPdf | 30176 | 14 | — | 0460-statistics-1.js |
| distMoments | 30211 | 7 | — | 0470-statistics-2.js |
| distRange | 30218 | 8 | — | 0470-statistics-2.js |
| distExpr | 30232 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30249 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30292 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30320 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30336 | 8 | — | 0470-statistics-2.js |
| tickNum | 30344 | 1 | — | 0470-statistics-2.js |
| binStep | 30348 | 10 | — | 0470-statistics-2.js |
| statPoly | 30359 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30380 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30382 | 1 | — | 0470-statistics-2.js |
| statsNow | 30388 | 1 | — | 0470-statistics-2.js |
| statsWith | 30395 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30407 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30430 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30444 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31181 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31546 | 1 | — | 0480-tools-1.js |
| toolMatches | 31547 | 6 | — | 0480-tools-1.js |
| toolTexts | 31558 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31571 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31580 | 4 | — | 0480-tools-1.js |
| toolMoment | 31589 | 1 | — | 0480-tools-1.js |
| toolCopy | 31590 | 1 | — | 0480-tools-1.js |
| toolKeep | 31591 | 1 | — | 0480-tools-1.js |
| toolMemo | 31593 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31594 | 1 | — | 0480-tools-1.js |
| itApi | 31595 | 8 | — | 0480-tools-1.js |
| loadCAD | 31604 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31610 | 4 | — | 0480-tools-1.js |
| cadApi | 31614 | 12 | — | 0480-tools-1.js |
| openCAD | 31626 | 4 | — | 0480-tools-1.js |
| pickCad | 31632 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31657 | 8 | — | 0480-tools-1.js |
| cadArrived | 31665 | 26 | — | 0480-tools-1.js |
| loadAR | 31692 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31695 | 4 | — | 0480-tools-1.js |
| arApi | 31701 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31708 | 3 | — | 0480-tools-1.js |
| loadTech | 31714 | 4 | — | 0480-tools-1.js |
| jsonOf | 31718 | 1 | — | 0480-tools-1.js |
| techApi | 31719 | 23 | — | 0480-tools-1.js |
| openTech | 31742 | 3 | — | 0480-tools-1.js |
| addToolLine | 31747 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31761 | 1 | — | 0480-tools-1.js |
| itKindOf | 31766 | 15 | — | 0480-tools-1.js |
| itWork | 31781 | 4 | — | 0480-tools-1.js |
| itPreview | 31786 | 8 | — | 0480-tools-1.js |
| itCommit | 31795 | 8 | — | 0480-tools-1.js |
| updateItBand | 31806 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31822 | 3 | — | 0480-tools-1.js |
| useTool | 31825 | 11 | — | 0480-tools-1.js |
| toolRow | 31836 | 5 | — | 0480-tools-1.js |
| openTools | 31841 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31907 | 2 | — | 0480-tools-1.js |
| PV | 31910 | 23 | — | 0480-tools-1.js |
| PHYS | 31935 | 144 | — | 0480-tools-1.js |
| sigDigits | 32080 | 8 | — | 0480-tools-1.js |
| sigRound | 32090 | 13 | — | 0480-tools-1.js |
| unitShow | 32104 | 1 | — | 0480-tools-1.js |
| supNum | 32105 | 1 | — | 0480-tools-1.js |
| unitDim | 32108 | 8 | — | 0480-tools-1.js |
| physValue | 32118 | 11 | — | 0480-tools-1.js |
| physParse | 32130 | 6 | — | 0480-tools-1.js |
| physSolve | 32137 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32177 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32378 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32379 | 1 | — | 0480-tools-1.js |
| prRng | 32382 | 5 | — | 0480-tools-1.js |
| prGcd | 32387 | 1 | — | 0480-tools-1.js |
| prQ | 32388 | 1 | — | 0480-tools-1.js |
| prQtext | 32389 | 1 | — | 0480-tools-1.js |
| prPoly | 32392 | 9 | — | 0480-tools-1.js |
| prMake | 32402 | 75 | — | 0480-tools-1.js |
| prSteps | 32478 | 1 | — | 0480-tools-1.js |
| prAsk | 32479 | 6 | — | 0480-tools-1.js |
| prAnswer | 32486 | 8 | — | 0480-tools-1.js |
| prParts | 32495 | 7 | — | 0480-tools-1.js |
| prJudge | 32503 | 23 | — | 0480-tools-1.js |
| prHint | 32527 | 11 | — | 0480-tools-1.js |
| prRedo | 32538 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32539 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32540 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32544 | 2 | — | 0480-tools-1.js |
| prIsIT | 32546 | 1 | — | 0480-tools-1.js |
| prSub | 32547 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32548 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32549 | 76 | — | 0480-tools-1.js |
| prAskIT | 32625 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32651 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32663 | 18 | — | 0480-tools-1.js |
| prHintIT | 32682 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32710 | 32 | — | 0480-tools-1.js |
| itGoName | 32858 | 6 | — | 0490-tools-2.js |
| itGo | 32864 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32869 | 23 | — | 0490-tools-2.js |
| openITIndex | 32892 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32906 | 13 | — | 0490-tools-2.js |
| prPrint | 32919 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32929 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33039 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33123 | 1 | — | 0490-tools-2.js |
| cardOf | 33132 | 1 | — | 0490-tools-2.js |
| levelName | 33133 | 1 | — | 0490-tools-2.js |
| openLearn | 33134 | 30 | — | 0490-tools-2.js |
| cardGraph | 33165 | 34 | — | 0490-tools-2.js |
| cardExample | 33202 | 18 | — | 0490-tools-2.js |
| cardSection | 33220 | 1 | — | 0490-tools-2.js |
| symLearned | 33237 | 1 | — | 0490-tools-2.js |
| symDictInto | 33238 | 26 | — | 0490-tools-2.js |
| symExample | 33266 | 5 | — | 0490-tools-2.js |
| symSlider | 33272 | 25 | — | 0490-tools-2.js |
| openSymCard | 33298 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33325 | 33 | — | 0490-tools-2.js |
| openCard | 33359 | 34 | — | 0490-tools-2.js |
| autoArgs | 33394 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33404 | 27 | — | 0490-tools-2.js |
| keyWhere | 33435 | 8 | — | 0490-tools-2.js |
| howShown | 33443 | 1 | — | 0490-tools-2.js |
| howGo | 33444 | 1 | — | 0490-tools-2.js |
| howRow | 33445 | 9 | — | 0490-tools-2.js |
| cardForLine | 33455 | 24 | — | 0490-tools-2.js |
| cardKeys | 33480 | 1 | — | 0490-tools-2.js |
| cardHow | 33485 | 7 | — | 0490-tools-2.js |
| lsE | 33493 | 1 | — | 0490-tools-2.js |
| lsS | 33494 | 1 | — | 0490-tools-2.js |
| lessonFill | 33505 | 10 | — | 0490-tools-2.js |
| prHow | 33516 | 1 | — | 0490-tools-2.js |
| unitSheet | 33519 | 10 | — | 0490-tools-2.js |
| newestLine | 33532 | 1 | — | 0490-tools-2.js |
| openToolId | 33533 | 1 | — | 0490-tools-2.js |
| open3dTry | 33534 | 7 | — | 0490-tools-2.js |
| needLine | 33541 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33542 | 36 | — | 0490-tools-2.js |
| openAppCard | 33578 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33597 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33602 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33610 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33622 | 8 | — | 0500-lists.js |
| openLists | 33630 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33640 | 45 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33702 | 2 | — | 0510-result-actions.js |
| copyActs | 33704 | 1 | — | 0510-result-actions.js |
| valueSheet | 33705 | 6 | — | 0510-result-actions.js |
| resultSheet | 33713 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33727 | 7 | — | 0510-result-actions.js |
| keepResult | 33739 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33906 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34108 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34145 | 10 | — | 0520-settings.js |
| fitBar | 34161 | 8 | — | 0520-settings.js |
| fitEntry | 34179 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34195 | 10 | — | 0520-settings.js |
| precisionSheet | 34206 | 14 | — | 0520-settings.js |
| cycle | 34220 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34246 | 5 | — | 0530-about.js |
| shareApp | 34252 | 6 | — | 0530-about.js |
| sendFeedback | 34260 | 9 | — | 0530-about.js |
| openAbout | 34269 | 51 | — | 0530-about.js |
| loadLicenses | 34321 | 10 | — | 0530-about.js |
| openLicenses | 34331 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34361 | 1 | — | 0540-pro.js |
| proPrompt | 34367 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34404 | 5 | — | 0540-pro.js |
| openTerms | 34412 | 1 | — | 0540-pro.js |
| cautionLine | 34418 | 4 | — | 0540-pro.js |
| joinSentences | 34423 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34428 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34440 | 1 | — | 0540-pro.js |
| PRO_LINE | 34442 | 24 | — | 0540-pro.js |
| PRO_INFO | 34467 | 32 | — | 0540-pro.js |
| proFeatures | 34503 | 7 | — | 0540-pro.js |
| proIco | 34533 | 6 | — | 0540-pro.js |
| freeFeatures | 34540 | 6 | — | 0540-pro.js |
| openPro | 34546 | 7 | — | 0540-pro.js |
| proStrip | 34557 | 18 | — | 0540-pro.js |
| fillPro | 34575 | 78 | — | 0540-pro.js |
| buyPro | 34653 | 4 | — | 0540-pro.js |
| restorePro | 34657 | 5 | — | 0540-pro.js |
| proChanged | 34663 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34679 | 30 | — | 0550-export.js |
| plainNumber | 34714 | 4 | — | 0550-export.js |
| clearHistImport | 34726 | 4 | histImport | 0550-export.js |
| importHistory | 34730 | 6 | histImport | 0550-export.js |
| csvContext | 34751 | 6 | — | 0550-export.js |
| readContext | 34757 | 13 | — | 0550-export.js |
| mapSnapshot | 34770 | 1 | — | 0550-export.js |
| fitFormOk | 34775 | 1 | — | 0550-export.js |
| histArith | 34781 | 28 | — | 0550-export.js |
| histValueOk | 34809 | 1 | — | 0550-export.js |
| histDec | 34817 | 1 | — | 0550-export.js |
| histKindCell | 34825 | 1 | — | 0550-export.js |
| histValueCell | 34832 | 1 | — | 0550-export.js |
| histSolFits | 34835 | 9 | — | 0550-export.js |
| histValueFits | 34847 | 21 | — | 0550-export.js |
| histToolFromFile | 34872 | 15 | — | 0550-export.js |
| histKeyExpr | 34888 | 1 | — | 0550-export.js |
| histFromComma | 34890 | 7 | — | 0550-export.js |
| histFromFile | 34901 | 6 | — | 0550-export.js |
| histExprFromFile | 34910 | 4 | — | 0550-export.js |
| histMinute | 34916 | 1 | — | 0550-export.js |
| histFileSame | 34929 | 23 | — | 0550-export.js |
| histAnswerKey | 34955 | 6 | — | 0550-export.js |
| histSameLine | 34964 | 2 | — | 0550-export.js |
| renumberRead | 34970 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34985 | 6 | — | 0550-export.js |
| parseHistoryFile | 34992 | 91 | — | 0550-export.js |
| histCsvKey | 35108 | 1 | — | 0550-export.js |
| readHistoryFile | 35117 | 85 | histPinned | 0550-export.js |
| historyFileText | 35206 | 1 | — | 0550-export.js |
| exportHistory | 35209 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35240 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35245 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35253 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35263 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35269 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35278 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35296 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35326 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35349 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35356 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35391 | 7 | — | 0570-back-pause.js |
| resetKeys | 35402 | 5 | — | 0570-back-pause.js |
| resetSheet | 35407 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35432 | 12 | — | 0570-back-pause.js |
| undoReady | 35446 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35450 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35452 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35455 | 7 | — | 0570-back-pause.js |
| resetAll | 35462 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35492 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35501 | 23 | — | 0570-back-pause.js |
| defsOf | 35524 | 1 | — | 0570-back-pause.js |
| namesGone | 35526 | 10 | — | 0570-back-pause.js |
| putBackLater | 35539 | 7 | — | 0570-back-pause.js |
| lostSheet | 35548 | 10 | — | 0570-back-pause.js |
| resetUndo | 35558 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35619 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35628 | 4 | — | 0570-back-pause.js |
| plainObj | 35632 | 1 | — | 0570-back-pause.js |
| keptInner | 35634 | 1 | — | 0570-back-pause.js |
| nameOk | 35636 | 1 | — | 0570-back-pause.js |
| textOk | 35637 | 1 | — | 0570-back-pause.js |
| defVarOk | 35638 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35639 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35642 | 2 | — | 0570-back-pause.js |
| backupValue | 35645 | 56 | — | 0570-back-pause.js |
| backupCheck | 35704 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35753 | 4 | — | 0570-back-pause.js |
| utf8Size | 35778 | 10 | — | 0570-back-pause.js |
| megabytes | 35788 | 1 | — | 0570-back-pause.js |
| groupedInt | 35789 | 1 | — | 0570-back-pause.js |
| backupOver | 35791 | 35 | — | 0570-back-pause.js |
| backupData | 35827 | 24 | — | 0570-back-pause.js |
| backupExport | 35851 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35888 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35902 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35920 | 13 | — | 0570-back-pause.js |
| backupArrived | 35934 | 7 | — | 0570-back-pause.js |
| backupSheet | 35942 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35972 | 1 | — | 0570-back-pause.js |
| defineEach | 35974 | 12 | — | 0570-back-pause.js |
| backupApply | 35986 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36035 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36036 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36069 | 3 | — | 0580-boot.js |
| activeSkin | 36072 | 1 | — | 0580-boot.js |
| skinFace | 36074 | 6 | — | 0580-boot.js |
| openSettingAt | 36081 | 8 | — | 0580-boot.js |
| openThemes | 36090 | 5 | — | 0580-boot.js |
| closeSkinTip | 36100 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36101 | 21 | skinTip | 0580-boot.js |
| tellBars | 36125 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36135 | 7 | — | 0580-boot.js |
| addKeyHint | 36143 | 4 | — | 0580-boot.js |
| syncKeyHints | 36147 | 6 | — | 0580-boot.js |
| fitKeyHints | 36155 | 13 | — | 0580-boot.js |
| applyTheme | 36169 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36200 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36224 | 20 | — | 0580-boot.js |
| chooseLanguage | 36247 | 5 | — | 0580-boot.js |
| langAutoLabel | 36253 | 5 | — | 0580-boot.js |
| langAutoNote | 36258 | 1 | — | 0580-boot.js |
| setLanguage | 36259 | 25 | — | 0580-boot.js |
| boot | 36308 | 28 | — | 0580-boot.js |
| startupMark | 36341 | 8 | — | 0580-boot.js |
| startEngine | 36349 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
