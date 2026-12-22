# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,484、ページの関数の一番上の関数 1,595、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22689 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30493 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29522 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24074 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22433 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5131 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27381 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25500 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33981 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16245 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13360 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21519 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24718 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32239 | 193 | tools | 0480-tools-1.js |
| openWhole | 8830 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18838 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20512 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31231 | 171 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19603 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16468 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21311 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29122 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11138 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25809 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31997 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17033 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15990 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15745 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14040 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20985 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11300 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1559 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2550 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27614 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1433 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10572 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1566 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2056 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2291 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25982 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7967 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2515 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26110 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29395 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1563 | 46 | 2 | keepLine, releaseKept |
| histSel | 1541 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1568 | 7 | 2 | liveCell, liveCellOff |
| page | 1850 | 7 | 2 | setPage, settingsChanged |
| sugData | 12211 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36112 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1541 | 4 | 2 | closeNews, showNews |
| memory | 1543 | 4 | 2 | memAdd, memOp |
| fromBand | 1569 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5108 | 3 | 2 | commit, commitWork |
| stopping | 5108 | 3 | 2 | commit, commitWork |
| skinTip | 36177 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1541 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1568 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1639 | 2 | 2 | autoFold, foldKeys |
| refitT | 666 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 747 | 1 | 2 | openSettings, saveSettings |
| livePending | 1567 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5108 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11671 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12211 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34801 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26825 | 4 | 1 | digitsMark |
| histReveal | 1572 | 3 | 1 | revealHistLine |
| pinch | 1699 | 3 | 1 | bindPinch |
| engineName | 34314 | 3 | 1 | startEngine |
| toastTimer | 343 | 2 | 1 | toast |
| ansFromPage | 516 | 2 | 1 | setAnsFromPage |
| liveRes | 1567 | 2 | 1 | showPreview |
| progEl | 2228 | 2 | 1 | progBand |
| previewTimer | 3118 | 2 | 1 | exprChanged |
| busyTimer | 5108 | 2 | 1 | commitWork |
| flashTimer | 5402 | 2 | 1 | flashRecorded |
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
| noEndZeros | 3667 | 7 | — | 0090-elements-2.js |
| numberNodes | 3677 | 41 | — | 0090-elements-2.js |
| plainInto | 3719 | 14 | — | 0090-elements-2.js |
| groupText | 3739 | 14 | — | 0090-elements-2.js |
| mathWords | 3757 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3821 | 8 | — | 0090-elements-2.js |
| mjLoad | 3835 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3855 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3892 | 7 | — | 0090-elements-2.js |
| showResult | 3899 | 20 | — | 0090-elements-2.js |
| showReply | 3919 | 1 | — | 0090-elements-2.js |
| fitLines | 3922 | 27 | — | 0090-elements-2.js |
| mathResult | 3955 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4096 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4097 | 6 | — | 0090-elements-2.js |
| endsOpen | 4104 | 1 | — | 0090-elements-2.js |
| localMessage | 4105 | 13 | — | 0090-elements-2.js |
| sayable | 4126 | 1 | — | 0090-elements-2.js |
| POLE | 4127 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4128 | 1 | — | 0090-elements-2.js |
| typedCall | 4130 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4141 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4154 | 1 | — | 0100-giac-1.js |
| casKind | 4155 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4174 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4186 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4196 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4206 | 10 | — | 0100-giac-1.js |
| casHint | 4217 | 13 | — | 0100-giac-1.js |
| casLoad | 4233 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4237 | 9 | — | 0100-giac-1.js |
| casFailText | 4248 | 1 | — | 0100-giac-1.js |
| casPlain | 4255 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4256 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4261 | 6 | — | 0100-giac-1.js |
| casSame | 4269 | 5 | — | 0100-giac-1.js |
| casNum | 4290 | 6 | — | 0100-giac-1.js |
| casClose | 4298 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4303 | 1 | — | 0100-giac-1.js |
| listOf | 4304 | 1 | — | 0100-giac-1.js |
| casCheck | 4305 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4413 | 5 | — | 0100-giac-1.js |
| casDefinite | 4423 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4475 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4507 | 23 | — | 0100-giac-1.js |
| topSplit | 4531 | 9 | — | 0100-giac-1.js |
| casAngled | 4546 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4552 | 12 | — | 0100-giac-1.js |
| casTry | 4564 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4699 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4718 | 65 | — | 0100-giac-1.js |
| topArgs | 4784 | 10 | — | 0100-giac-1.js |
| engineForm | 4798 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4799 | 77 | — | 0100-giac-1.js |
| exactAgain | 4887 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4898 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4935 | 15 | — | 0100-giac-1.js |
| quantityName | 4950 | 1 | — | 0100-giac-1.js |
| dimText | 4952 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4964 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4969 | 25 | — | 0100-giac-1.js |
| showPreview | 5002 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5014 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5015 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5016 | 36 | — | 0100-giac-1.js |
| inchHint | 5055 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5066 | 1 | — | 0100-giac-1.js |
| symbolNote | 5069 | 20 | — | 0100-giac-1.js |
| inchNote | 5089 | 11 | — | 0100-giac-1.js |
| cutMessage | 5101 | 6 | — | 0100-giac-1.js |
| commit | 5119 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5131 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5396 | 1 | — | 0100-giac-1.js |
| keptStale | 5397 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5399 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5403 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5410 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5454 | 19 | — | 0100-giac-1.js |
| releaseKept | 5475 | 31 | kept | 0100-giac-1.js |
| keptCut | 5511 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5559 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5582 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5592 | 16 | — | 0100-giac-1.js |
| definitionMade | 5608 | 27 | — | 0100-giac-1.js |
| setInput | 5635 | 8 | — | 0100-giac-1.js |
| hasAns | 5649 | 1 | — | 0110-giac-2.js |
| ansResolved | 5650 | 13 | — | 0110-giac-2.js |
| ansAgain | 5668 | 22 | ansLater | 0110-giac-2.js |
| announce | 5713 | 7 | — | 0110-giac-2.js |
| formBoxes | 5746 | 1 | — | 0110-giac-2.js |
| cfRow | 5748 | 1 | — | 0110-giac-2.js |
| cfCol | 5749 | 1 | — | 0110-giac-2.js |
| cfOp | 5750 | 1 | — | 0110-giac-2.js |
| cfBig | 5751 | 1 | — | 0110-giac-2.js |
| cfT | 5752 | 1 | — | 0110-giac-2.js |
| cfLbl | 5753 | 1 | — | 0110-giac-2.js |
| textWidth | 5853 | 1 | — | 0110-giac-2.js |
| cfTeX | 5855 | 1 | — | 0110-giac-2.js |
| renderTeX | 5856 | 4 | — | 0110-giac-2.js |
| scanBox | 5864 | 11 | — | 0110-giac-2.js |
| boxText | 5876 | 5 | — | 0110-giac-2.js |
| isName | 5881 | 1 | — | 0110-giac-2.js |
| asUnknown | 5884 | 5 | — | 0110-giac-2.js |
| formUnknown | 5892 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5894 | 9 | — | 0110-giac-2.js |
| formVar | 5904 | 5 | — | 0110-giac-2.js |
| formValue | 5909 | 10 | — | 0110-giac-2.js |
| eqNames | 5920 | 4 | — | 0110-giac-2.js |
| countEq | 5924 | 1 | — | 0110-giac-2.js |
| formProblems | 5926 | 36 | — | 0110-giac-2.js |
| formMissing | 5963 | 9 | — | 0110-giac-2.js |
| openForm | 5973 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6096 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6158 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6182 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6232 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6236 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6271 | 7 | — | 0110-giac-2.js |
| showCellPos | 6278 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6283 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6311 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6321 | 1 | — | 0110-giac-2.js |
| buildEquations | 6322 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6356 | 2 | — | 0110-giac-2.js |
| removeEquation | 6358 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6369 | 6 | — | 0110-giac-2.js |
| eqSide | 6376 | 5 | — | 0110-giac-2.js |
| solveExpr | 6381 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6395 | 4 | — | 0110-giac-2.js |
| closeForm | 6399 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6411 | 4 | — | 0110-giac-2.js |
| focusBox | 6418 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6427 | 11 | — | 0110-giac-2.js |
| formEnter | 6441 | 17 | — | 0110-giac-2.js |
| formChanged | 6458 | 67 | — | 0110-giac-2.js |
| revealResult | 6529 | 14 | — | 0110-giac-2.js |
| formInsert | 6544 | 17 | — | 0110-giac-2.js |
| formCalculate | 6561 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6594 | 8 | — | 0110-giac-2.js |
| formRestore | 6602 | 8 | — | 0110-giac-2.js |
| formRemember | 6611 | 19 | — | 0110-giac-2.js |
| keepDraft | 6633 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6638 | 5 | — | 0110-giac-2.js |
| formStep | 6644 | 14 | — | 0110-giac-2.js |
| formClear | 6658 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6669 | 23 | — | 0110-giac-2.js |
| matrixCells | 6693 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6703 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6716 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6733 | 11 | — | 0110-giac-2.js |
| pasteValue | 6746 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6754 | 10 | — | 0110-giac-2.js |
| pastedValues | 6765 | 12 | — | 0110-giac-2.js |
| pasteText | 6779 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6785 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6852 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6861 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6890 | 27 | — | 0110-giac-2.js |
| parseBlock | 6917 | 17 | — | 0110-giac-2.js |
| formPaste | 6934 | 42 | — | 0110-giac-2.js |
| splitTop | 6978 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6989 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7032 | 8 | — | 0110-giac-2.js |
| hasX | 7046 | 1 | — | 0110-giac-2.js |
| hasVar | 7047 | 1 | — | 0110-giac-2.js |
| r6 | 7048 | 1 | — | 0110-giac-2.js |
| eqVars | 7049 | 4 | — | 0110-giac-2.js |
| formGraphable | 7053 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7073 | 11 | — | 0110-giac-2.js |
| around | 7084 | 1 | — | 0110-giac-2.js |
| pairText | 7085 | 1 | — | 0110-giac-2.js |
| formGraph | 7086 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7170 | 11 | — | 0120-giac-3.js |
| plotSystem | 7182 | 15 | — | 0120-giac-3.js |
| matrixRows | 7208 | 15 | — | 0120-giac-3.js |
| graphRoute | 7223 | 32 | — | 0120-giac-3.js |
| graphOf | 7255 | 23 | — | 0120-giac-3.js |
| graphLabel | 7279 | 2 | — | 0120-giac-3.js |
| plottable | 7286 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7295 | 1 | — | 0120-giac-3.js |
| beforeClose | 7297 | 4 | — | 0120-giac-3.js |
| selectBox | 7303 | 17 | — | 0120-giac-3.js |
| firstPart | 7322 | 5 | — | 0120-giac-3.js |
| referenceParts | 7340 | 1 | — | 0120-giac-3.js |
| referenceText | 7341 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7342 | 1 | — | 0120-giac-3.js |
| lineRefs | 7344 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7345 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7367 | 16 | — | 0120-giac-3.js |
| rowValue | 7413 | 7 | — | 0120-giac-3.js |
| insertText | 7423 | 7 | — | 0120-giac-3.js |
| wrapValue | 7430 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7444 | 7 | — | 0120-giac-3.js |
| roundHowText | 7452 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7458 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7483 | 4 | — | 0120-giac-3.js |
| halfUlp | 7488 | 5 | — | 0120-giac-3.js |
| keptValue | 7500 | 7 | — | 0120-giac-3.js |
| applyUnc | 7509 | 10 | — | 0120-giac-3.js |
| settlePM | 7523 | 1 | — | 0120-giac-3.js |
| settleUnc | 7528 | 21 | — | 0120-giac-3.js |
| pmRight | 7567 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7568 | 1 | — | 0120-giac-3.js |
| lossKind | 7569 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7584 | 1 | — | 0120-giac-3.js |
| lossFound | 7587 | 17 | — | 0120-giac-3.js |
| settleLoss | 7606 | 31 | — | 0120-giac-3.js |
| lossPreview | 7639 | 6 | — | 0120-giac-3.js |
| decParts | 7647 | 6 | — | 0120-giac-3.js |
| sigDigits | 7654 | 1 | — | 0120-giac-3.js |
| roundSig | 7656 | 12 | — | 0120-giac-3.js |
| decAgree | 7669 | 7 | — | 0120-giac-3.js |
| curPrecision | 7677 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7681 | 1 | — | 0120-giac-3.js |
| ansBack | 7697 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7715 | 1 | — | 0120-giac-3.js |
| bigGet | 7721 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7724 | 1 | — | 0120-giac-3.js |
| bigTried | 7725 | 1 | — | 0120-giac-3.js |
| hpGet | 7726 | 1 | — | 0120-giac-3.js |
| selUnc | 7730 | 5 | — | 0120-giac-3.js |
| lineUsable | 7736 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7738 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7742 | 5 | — | 0120-giac-3.js |
| refApprox | 7748 | 12 | — | 0120-giac-3.js |
| refineRefs | 7764 | 31 | — | 0120-giac-3.js |
| askExact | 7799 | 5 | — | 0120-giac-3.js |
| knowSure | 7806 | 17 | — | 0120-giac-3.js |
| sureRefs | 7824 | 1 | — | 0120-giac-3.js |
| lineAgain | 7830 | 1 | — | 0120-giac-3.js |
| bigExact | 7831 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7873 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7885 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7891 | 4 | — | 0120-giac-3.js |
| insertResult | 7896 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7934 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7943 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7945 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7951 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7952 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7960 | 1 | — | 0120-giac-3.js |
| renderHistory | 7968 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8007 | 4 | — | 0120-giac-3.js |
| drawOlder | 8011 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8026 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8030 | 12 | — | 0120-giac-3.js |
| historyItem | 8043 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8106 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8132 | 16 | — | 0120-giac-3.js |
| oneItems | 8154 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8155 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8156 | 11 | — | 0120-giac-3.js |
| oneLines | 8167 | 14 | — | 0120-giac-3.js |
| edgeFade | 8183 | 6 | — | 0120-giac-3.js |
| fadeSel | 8193 | 1 | — | 0120-giac-3.js |
| fadesIn | 8194 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8207 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8216 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8242 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8293 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8294 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8302 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8336 | 92 | — | 0120-giac-3.js |
| functionOfX | 8431 | 8 | — | 0120-giac-3.js |
| outerParens | 8440 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8459 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8518 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8528 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8538 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8551 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8555 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8567 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8579 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8582 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8602 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8608 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8609 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8616 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8645 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8646 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8650 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8670 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8783 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8830 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9019 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9084 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9116 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9136 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10248 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10260 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10283 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10286 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10290 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10307 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10311 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10312 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10324 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10335 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10397 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10436 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10556 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10598 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10605 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10606 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10619 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10620 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10621 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10627 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10653 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10661 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10727 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10769 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10778 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10787 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10796 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10806 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10820 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10836 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10841 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10853 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10854 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10855 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10857 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10860 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10867 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10879 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10880 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10882 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10891 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10894 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10905 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10906 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10923 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10939 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10954 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10968 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10969 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10971 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11018 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11036 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11044 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11065 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11066 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11077 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11090 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11124 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11138 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11292 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11301 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11319 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11328 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11349 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11355 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11376 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11382 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11392 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11407 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11439 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11444 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11483 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11512 | 17 | — | 0150-a-line-of-the.js |
| panel | 11531 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11576 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11643 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11651 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11672 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11677 | 14 | — | 0160-examples.js |
| runStarter | 11691 | 6 | nextOpts | 0160-examples.js |
| useExample | 11841 | 5 | — | 0160-examples.js |
| openExamples | 11846 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11880 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11915 | 7 | — | 0170-catalogs.js |
| catName | 11959 | 1 | — | 0170-catalogs.js |
| openCatalog | 12078 | 73 | — | 0170-catalogs.js |
| catalogRow | 12151 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12184 | 11 | — | 0170-catalogs.js |
| useItem | 12195 | 5 | — | 0170-catalogs.js |
| unitText | 12237 | 5 | — | 0170-catalogs.js |
| loadSugData | 12242 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12249 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12277 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12293 | 15 | — | 0170-catalogs.js |
| unitsIn | 12310 | 14 | — | 0170-catalogs.js |
| unitNote | 12324 | 1 | — | 0170-catalogs.js |
| conversionChips | 12326 | 13 | — | 0170-catalogs.js |
| nameChips | 12341 | 40 | — | 0170-catalogs.js |
| unitCategory | 12382 | 4 | — | 0170-catalogs.js |
| showSuggest | 12386 | 11 | — | 0170-catalogs.js |
| applySuggest | 12398 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12419 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12461 | 62 | — | 0170-catalogs.js |
| argContext | 12528 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12546 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12582 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12610 | 1 | — | 0180-plot.js |
| topParts | 12612 | 12 | — | 0180-plot.js |
| topEquals | 12625 | 9 | — | 0180-plot.js |
| lineItems | 12637 | 28 | — | 0180-plot.js |
| equal2dKey | 12669 | 1 | — | 0180-plot.js |
| equal2dFor | 12670 | 9 | — | 0180-plot.js |
| plotItems | 12679 | 7 | — | 0180-plot.js |
| itemDefines | 12689 | 1 | — | 0180-plot.js |
| boxKind | 12703 | 1 | — | 0180-plot.js |
| tRange | 12705 | 1 | — | 0180-plot.js |
| sampleCurve | 12707 | 27 | — | 0180-plot.js |
| marchCells | 12736 | 48 | — | 0180-plot.js |
| gridAxis | 12784 | 1 | — | 0180-plot.js |
| computeImplicit | 12786 | 50 | — | 0180-plot.js |
| implicitWindow | 12837 | 8 | — | 0180-plot.js |
| shownExpr | 12848 | 1 | — | 0180-plot.js |
| setItems | 12849 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12890 | 1 | — | 0190-sliders.js |
| sliderLetters | 12892 | 13 | — | 0190-sliders.js |
| withSliders | 12906 | 4 | — | 0190-sliders.js |
| sliderOf | 12913 | 9 | — | 0190-sliders.js |
| sliderSet | 12922 | 5 | — | 0190-sliders.js |
| sliderNum | 12928 | 5 | — | 0190-sliders.js |
| sliderValues | 12933 | 5 | — | 0190-sliders.js |
| sliderShown | 12938 | 1 | — | 0190-sliders.js |
| sliderBox | 12941 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13067 | 22 | — | 0190-sliders.js |
| sliderGif | 13091 | 39 | — | 0190-sliders.js |
| frameWithBand | 13131 | 12 | — | 0190-sliders.js |
| closedCurve | 13145 | 6 | — | 0190-sliders.js |
| selfCrossings | 13157 | 35 | — | 0190-sliders.js |
| crossesItself | 13192 | 38 | — | 0190-sliders.js |
| overlapShare | 13233 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13269 | 1 | — | 0190-sliders.js |
| curveValue | 13270 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13286 | 23 | — | 0190-sliders.js |
| computeCurves | 13309 | 12 | — | 0190-sliders.js |
| curvesBox | 13322 | 8 | — | 0190-sliders.js |
| drawCurves | 13330 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13350 | 10 | — | 0190-sliders.js |
| openPlot | 13360 | 200 | — | 0190-sliders.js |
| openPlotWith | 13568 | 30 | — | 0190-sliders.js |
| askEngine | 13604 | 4 | — | 0190-sliders.js |
| numValue | 13612 | 4 | — | 0190-sliders.js |
| exactText | 13617 | 4 | — | 0190-sliders.js |
| applyPending | 13622 | 45 | — | 0190-sliders.js |
| compute | 13667 | 92 | — | 0190-sliders.js |
| autoView | 13759 | 50 | — | 0190-sliders.js |
| ctlRoom | 13810 | 4 | — | 0190-sliders.js |
| withoutRoom | 13815 | 5 | — | 0190-sliders.js |
| gifRoom | 13821 | 5 | — | 0190-sliders.js |
| niceStep | 13826 | 6 | — | 0190-sliders.js |
| engineNum | 13833 | 3 | — | 0190-sliders.js |
| fmt | 13837 | 7 | — | 0190-sliders.js |
| gridValues | 13846 | 8 | — | 0190-sliders.js |
| viewOk | 13855 | 4 | — | 0190-sliders.js |
| draw | 13859 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13970 | 27 | — | 0190-sliders.js |
| shortValue | 13999 | 10 | — | 0190-sliders.js |
| zoom | 14009 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14040 | 134 | — | 0190-sliders.js |
| showPoint | 14174 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14200 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14249 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14250 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14255 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14271 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14275 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14276 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14291 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14320 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14330 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14351 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14403 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14407 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14408 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14410 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14419 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14430 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14441 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14452 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14477 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14492 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14513 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14520 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14527 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14546 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14564 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14566 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14579 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14606 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14608 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14613 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14626 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14636 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14655 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14678 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14684 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14692 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14711 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14742 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14754 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14767 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14769 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14774 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14780 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14781 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14783 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14784 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14791 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14809 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14836 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14904 | 56 | — | 0230-area.js |
| syncAreaBox | 14961 | 8 | — | 0230-area.js |
| setAreaOpen | 14971 | 11 | — | 0230-area.js |
| revToggled | 14984 | 11 | — | 0230-area.js |
| revFailed | 15003 | 6 | — | 0230-area.js |
| revLit | 15009 | 1 | — | 0230-area.js |
| revTo3d | 15010 | 25 | — | 0230-area.js |
| revHint | 15037 | 13 | — | 0230-area.js |
| revReady | 15052 | 7 | — | 0230-area.js |
| buildShapes | 15063 | 27 | — | 0230-area.js |
| buildShapes2d | 15090 | 1 | — | 0230-area.js |
| drawShape2d | 15093 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15104 | 19 | — | 0230-area.js |
| areaG | 15123 | 1 | — | 0230-area.js |
| areaTyped | 15127 | 1 | — | 0230-area.js |
| areaPairChanged | 15128 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15195 | 16 | — | 0230-area.js |
| findCrossings | 15215 | 34 | — | 0230-area.js |
| crossingsOver | 15252 | 12 | — | 0230-area.js |
| niceNumber | 15266 | 14 | — | 0230-area.js |
| short | 15280 | 1 | — | 0230-area.js |
| numberPart | 15282 | 4 | — | 0230-area.js |
| splitRoots | 15287 | 8 | — | 0230-area.js |
| computeArea | 15298 | 10 | — | 0230-area.js |
| areaKey | 15309 | 4 | — | 0230-area.js |
| showAreaMode | 15313 | 7 | — | 0230-area.js |
| setAreaMode | 15320 | 11 | — | 0230-area.js |
| revealArea | 15332 | 9 | — | 0230-area.js |
| computeAreaOnly | 15342 | 75 | — | 0230-area.js |
| seriesY | 15419 | 11 | — | 0230-area.js |
| drawArea | 15430 | 88 | — | 0230-area.js |
| fmtK | 15519 | 5 | — | 0230-area.js |
| revState | 15525 | 4 | — | 0230-area.js |
| revUndoable | 15529 | 12 | — | 0230-area.js |
| revRestore | 15541 | 7 | — | 0230-area.js |
| revOpen | 15549 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15568 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15569 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15571 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15576 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15588 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15591 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15605 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15639 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15646 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15654 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15674 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15684 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15688 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15743 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15745 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15883 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15910 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15990 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16134 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16166 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16179 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16195 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16196 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16198 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16210 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16223 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16230 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16234 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16245 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16451 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16468 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16634 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16652 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16655 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16679 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16699 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16706 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16731 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16744 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16810 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16924 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16959 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16972 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17002 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17024 | 1 | — | 0260-volume.js |
| shapeTo3d | 17026 | 7 | — | 0260-volume.js |
| buildVolume3d | 17033 | 143 | — | 0260-volume.js |
| volumeAuto | 17178 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17190 | 6 | — | 0260-volume.js |
| drawSphere | 17198 | 25 | — | 0260-volume.js |
| clearVolume | 17224 | 8 | — | 0260-volume.js |
| setVolumeShade | 17234 | 15 | — | 0260-volume.js |
| solidNow | 17257 | 7 | — | 0260-volume.js |
| showSolidValues | 17264 | 17 | — | 0260-volume.js |
| solidRefresh | 17282 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17287 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17294 | 30 | — | 0260-volume.js |
| volumeSetup | 17325 | 10 | — | 0260-volume.js |
| realRegion | 17345 | 10 | — | 0260-volume.js |
| findRealRegion | 17355 | 58 | — | 0260-volume.js |
| signChanges | 17414 | 9 | — | 0260-volume.js |
| polar | 17423 | 1 | — | 0260-volume.js |
| regionExpr | 17426 | 6 | — | 0260-volume.js |
| regionNumeric | 17434 | 10 | — | 0260-volume.js |
| regionDigits | 17445 | 1 | — | 0260-volume.js |
| regionExact | 17451 | 1 | — | 0260-volume.js |
| regionIntegral | 17454 | 9 | — | 0260-volume.js |
| aboutValue | 17464 | 1 | — | 0260-volume.js |
| computeVolume | 17467 | 32 | — | 0260-volume.js |
| encOffer | 17502 | 9 | — | 0260-volume.js |
| computeSurface | 17513 | 64 | — | 0260-volume.js |
| encD | 17600 | 1 | — | 0260-volume.js |
| encGrid | 17602 | 5 | — | 0260-volume.js |
| encParts | 17608 | 22 | — | 0260-volume.js |
| encEdge | 17632 | 14 | — | 0260-volume.js |
| nearSimples | 17647 | 12 | — | 0260-volume.js |
| nearSimple | 17659 | 1 | — | 0260-volume.js |
| shiftSq | 17661 | 1 | — | 0260-volume.js |
| encValues | 17663 | 1 | — | 0260-volume.js |
| encRound | 17665 | 39 | — | 0260-volume.js |
| encRect | 17706 | 33 | — | 0260-volume.js |
| encSum | 17741 | 28 | — | 0260-volume.js |
| encNumeric | 17771 | 6 | — | 0260-volume.js |
| encText | 17778 | 12 | — | 0260-volume.js |
| encExpr | 17792 | 13 | — | 0260-volume.js |
| encIntegral | 17807 | 20 | — | 0260-volume.js |
| encRegion | 17830 | 34 | — | 0260-volume.js |
| computeEnclosed | 17865 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17955 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17956 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17969 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17981 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18002 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18004 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18103 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18175 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18192 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18192 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18194 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18201 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18216 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18224 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18230 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18264 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18274 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18286 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18370 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18376 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18385 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18458 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18460 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18469 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18494 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18525 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18591 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18611 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18624 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18635 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18636 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18642 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18692 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18693 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18699 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18723 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18732 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18763 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18770 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18773 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18780 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18798 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18802 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18825 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18832 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18837 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18838 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19021 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19034 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19084 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19092 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19108 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19142 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19160 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19161 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19168 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19174 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19186 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19191 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19206 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19225 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19246 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19296 | 10 | — | 0290-3d-plot-1.js |
| labText | 19307 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19310 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19311 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19322 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19337 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19342 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19361 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19376 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19405 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19407 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19409 | 1 | — | 0290-3d-plot-1.js |
| digits | 19411 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19421 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19425 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19432 | 29 | — | 0290-3d-plot-1.js |
| digText | 19462 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19471 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19473 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19475 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19479 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19491 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19571 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19580 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19596 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19603 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19772 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19799 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19828 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19849 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19861 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19874 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19887 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19947 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19950 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19979 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20057 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20088 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20130 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20176 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20183 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20189 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20198 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20203 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20209 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20210 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20211 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20215 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20216 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20217 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20225 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20277 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20301 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20358 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20388 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20419 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20443 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20450 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20505 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20512 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20723 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20742 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20785 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20788 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20789 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20791 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20795 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20801 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20916 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20965 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20985 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21120 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21133 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21190 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21311 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21476 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21519 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21719 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21740 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21742 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21753 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21772 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21803 | 1 | — | 0310-3d-plot-3.js |
| pp | 21805 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21808 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21815 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21825 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21832 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21870 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21910 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21918 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21925 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21955 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21957 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21964 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21981 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21995 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22070 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22185 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22255 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22284 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22337 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22362 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22421 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22433 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22685 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22689 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23472 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23485 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23506 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23537 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23757 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23758 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23760 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23769 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23770 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23772 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23775 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23776 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23782 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23793 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23794 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23807 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23840 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23854 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23874 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23897 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23921 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23942 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23957 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23977 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24002 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24012 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24035 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24048 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24074 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24603 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24609 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24611 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24630 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24688 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24692 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24698 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24706 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24718 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24920 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24923 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24926 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24927 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24928 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24954 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24961 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24973 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24982 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25002 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25025 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25031 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25035 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25054 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25092 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25136 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25170 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25172 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25173 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25179 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25181 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25193 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25206 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25218 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25229 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25248 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25261 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25283 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25290 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25302 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25307 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25352 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25380 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25395 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25432 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25500 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25713 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25738 | 14 | — | 0380-user-definitions.js |
| noteNames | 25753 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25769 | 26 | — | 0380-user-definitions.js |
| renameDef | 25799 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25808 | 1 | — | 0380-user-definitions.js |
| openDefs | 25809 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25956 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25964 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25983 | 9 | — | 0390-exchange-rates.js |
| openRates | 25992 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26026 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26036 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26037 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26046 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26057 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26067 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26111 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26132 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26144 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26157 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26170 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26171 | 28 | — | 0400-history-search-selection.js |
| selKey | 26204 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26205 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26229 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26254 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26262 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26290 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26298 | 12 | — | 0400-history-search-selection.js |
| selMore | 26310 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26383 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26388 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26400 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26401 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26417 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26426 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26451 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26476 | 12 | — | 0410-memory-keys.js |
| showMemory | 26488 | 6 | — | 0410-memory-keys.js |
| memOp | 26500 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26517 | 3 | — | 0410-memory-keys.js |
| memAdd | 26520 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26570 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26587 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26597 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26603 | 5 | — | 0420-what-is-new.js |
| closeNews | 26610 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26611 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26656 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26679 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26680 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26683 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26694 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26696 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26725 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26735 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26740 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26749 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26799 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26801 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26817 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26826 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26835 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26853 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26875 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26893 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26902 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26919 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26922 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26928 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26937 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26947 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26958 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26982 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27003 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27004 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27018 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27024 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27030 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27045 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27149 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27156 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27184 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27190 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27199 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27206 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27215 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27220 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27225 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27226 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27227 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27236 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27241 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27252 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27259 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27283 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27286 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27303 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27334 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27341 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27344 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27347 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27351 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27362 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27381 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27599 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27617 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27619 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27627 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27630 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27639 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27646 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27653 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27681 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27682 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27686 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27698 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27712 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27774 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27807 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27896 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27909 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27942 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28005 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28007 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28043 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28050 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28052 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28053 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28055 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28055 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28056 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28058 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28060 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28061 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28064 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28068 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28068 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28070 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28071 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28072 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28074 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28076 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28089 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28095 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28098 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28099 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28103 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28164 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28174 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28184 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28287 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28362 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28412 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28485 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28525 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28530 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28536 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28594 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28601 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28603 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28623 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28624 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28625 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28627 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28630 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28631 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28677 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28692 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28696 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28702 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28708 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28754 | 1 | — | 0450-conversion.js |
| fuelFrom | 28755 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28758 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28777 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28779 | 5 | — | 0460-statistics-1.js |
| statNum | 28785 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28800 | 5 | — | 0460-statistics-1.js |
| statVal | 28809 | 4 | — | 0460-statistics-1.js |
| statPlain | 28821 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28832 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28844 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28856 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28869 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28876 | 4 | — | 0460-statistics-1.js |
| statMedian | 28886 | 1 | — | 0460-statistics-1.js |
| statSum | 28890 | 5 | — | 0460-statistics-1.js |
| statOne | 28896 | 17 | — | 0460-statistics-1.js |
| allSame | 28916 | 1 | — | 0460-statistics-1.js |
| statLine | 28919 | 17 | — | 0460-statistics-1.js |
| statR2 | 28938 | 10 | — | 0460-statistics-1.js |
| statModels | 28949 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29068 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29078 | 14 | — | 0460-statistics-1.js |
| slipKey | 29120 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29122 | 155 | — | 0460-statistics-1.js |
| importDecode | 29292 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29309 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29330 | 7 | — | 0460-statistics-1.js |
| importParse | 29338 | 33 | — | 0460-statistics-1.js |
| importFailText | 29371 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29382 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29397 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29472 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29496 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29502 | 2 | — | 0460-statistics-1.js |
| noteWord | 29506 | 1 | — | 0460-statistics-1.js |
| noteUses | 29508 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29522 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30198 | 9 | — | 0460-statistics-1.js |
| DISTS | 30208 | 7 | — | 0460-statistics-1.js |
| distCheck | 30217 | 7 | — | 0460-statistics-1.js |
| distPdf | 30225 | 14 | — | 0460-statistics-1.js |
| distMoments | 30260 | 7 | — | 0470-statistics-2.js |
| distRange | 30267 | 8 | — | 0470-statistics-2.js |
| distExpr | 30281 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30298 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30341 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30369 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30385 | 8 | — | 0470-statistics-2.js |
| tickNum | 30393 | 1 | — | 0470-statistics-2.js |
| binStep | 30397 | 10 | — | 0470-statistics-2.js |
| statPoly | 30408 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30429 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30431 | 1 | — | 0470-statistics-2.js |
| statsNow | 30437 | 1 | — | 0470-statistics-2.js |
| statsWith | 30444 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30456 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30479 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30493 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31231 | 171 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31608 | 1 | — | 0480-tools-1.js |
| toolMatches | 31609 | 6 | — | 0480-tools-1.js |
| toolTexts | 31620 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31633 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31642 | 4 | — | 0480-tools-1.js |
| toolMoment | 31651 | 1 | — | 0480-tools-1.js |
| toolCopy | 31652 | 1 | — | 0480-tools-1.js |
| toolKeep | 31653 | 1 | — | 0480-tools-1.js |
| toolMemo | 31655 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31656 | 1 | — | 0480-tools-1.js |
| itApi | 31657 | 8 | — | 0480-tools-1.js |
| loadCAD | 31666 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31672 | 4 | — | 0480-tools-1.js |
| cadApi | 31676 | 12 | — | 0480-tools-1.js |
| openCAD | 31688 | 4 | — | 0480-tools-1.js |
| pickCad | 31694 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31719 | 8 | — | 0480-tools-1.js |
| cadArrived | 31727 | 26 | — | 0480-tools-1.js |
| loadAR | 31754 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31757 | 4 | — | 0480-tools-1.js |
| arApi | 31763 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31770 | 3 | — | 0480-tools-1.js |
| loadTech | 31776 | 4 | — | 0480-tools-1.js |
| jsonOf | 31780 | 1 | — | 0480-tools-1.js |
| techApi | 31781 | 23 | — | 0480-tools-1.js |
| openTech | 31804 | 3 | — | 0480-tools-1.js |
| addToolLine | 31809 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31823 | 1 | — | 0480-tools-1.js |
| itKindOf | 31828 | 15 | — | 0480-tools-1.js |
| itWork | 31843 | 4 | — | 0480-tools-1.js |
| itPreview | 31848 | 8 | — | 0480-tools-1.js |
| itCommit | 31857 | 8 | — | 0480-tools-1.js |
| updateItBand | 31868 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31884 | 3 | — | 0480-tools-1.js |
| useTool | 31887 | 11 | — | 0480-tools-1.js |
| toolRow | 31898 | 5 | — | 0480-tools-1.js |
| openTools | 31903 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31969 | 2 | — | 0480-tools-1.js |
| PV | 31972 | 23 | — | 0480-tools-1.js |
| PHYS | 31997 | 144 | — | 0480-tools-1.js |
| sigDigits | 32142 | 8 | — | 0480-tools-1.js |
| sigRound | 32152 | 13 | — | 0480-tools-1.js |
| unitShow | 32166 | 1 | — | 0480-tools-1.js |
| supNum | 32167 | 1 | — | 0480-tools-1.js |
| unitDim | 32170 | 8 | — | 0480-tools-1.js |
| physValue | 32180 | 11 | — | 0480-tools-1.js |
| physParse | 32192 | 6 | — | 0480-tools-1.js |
| physSolve | 32199 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32239 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32440 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32441 | 1 | — | 0480-tools-1.js |
| prRng | 32444 | 5 | — | 0480-tools-1.js |
| prGcd | 32449 | 1 | — | 0480-tools-1.js |
| prQ | 32450 | 1 | — | 0480-tools-1.js |
| prQtext | 32451 | 1 | — | 0480-tools-1.js |
| prPoly | 32454 | 9 | — | 0480-tools-1.js |
| prMake | 32464 | 75 | — | 0480-tools-1.js |
| prSteps | 32540 | 1 | — | 0480-tools-1.js |
| prAsk | 32541 | 6 | — | 0480-tools-1.js |
| prAnswer | 32548 | 8 | — | 0480-tools-1.js |
| prParts | 32557 | 7 | — | 0480-tools-1.js |
| prJudge | 32565 | 23 | — | 0480-tools-1.js |
| prHint | 32589 | 11 | — | 0480-tools-1.js |
| prRedo | 32600 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32601 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32602 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32606 | 2 | — | 0480-tools-1.js |
| prIsIT | 32608 | 1 | — | 0480-tools-1.js |
| prSub | 32609 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32610 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32611 | 76 | — | 0480-tools-1.js |
| prAskIT | 32687 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32713 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32725 | 18 | — | 0480-tools-1.js |
| prHintIT | 32744 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32772 | 32 | — | 0480-tools-1.js |
| itGoName | 32920 | 6 | — | 0490-tools-2.js |
| itGo | 32926 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32931 | 23 | — | 0490-tools-2.js |
| openITIndex | 32954 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32968 | 13 | — | 0490-tools-2.js |
| prPrint | 32981 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32991 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33101 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33185 | 1 | — | 0490-tools-2.js |
| cardOf | 33194 | 1 | — | 0490-tools-2.js |
| levelName | 33195 | 1 | — | 0490-tools-2.js |
| openLearn | 33196 | 30 | — | 0490-tools-2.js |
| cardGraph | 33227 | 34 | — | 0490-tools-2.js |
| cardExample | 33265 | 18 | — | 0490-tools-2.js |
| cardSection | 33283 | 1 | — | 0490-tools-2.js |
| symLearned | 33300 | 1 | — | 0490-tools-2.js |
| symDictInto | 33301 | 26 | — | 0490-tools-2.js |
| symExample | 33331 | 7 | — | 0490-tools-2.js |
| symSlider | 33339 | 25 | — | 0490-tools-2.js |
| openSymCard | 33365 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33392 | 33 | — | 0490-tools-2.js |
| openCard | 33426 | 34 | — | 0490-tools-2.js |
| autoArgs | 33461 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33471 | 27 | — | 0490-tools-2.js |
| keyWhere | 33502 | 8 | — | 0490-tools-2.js |
| howShown | 33510 | 1 | — | 0490-tools-2.js |
| howGo | 33511 | 1 | — | 0490-tools-2.js |
| howRow | 33512 | 9 | — | 0490-tools-2.js |
| cardForLine | 33522 | 24 | — | 0490-tools-2.js |
| cardKeys | 33547 | 1 | — | 0490-tools-2.js |
| cardHow | 33552 | 7 | — | 0490-tools-2.js |
| lsE | 33560 | 1 | — | 0490-tools-2.js |
| lsS | 33561 | 1 | — | 0490-tools-2.js |
| lessonFill | 33572 | 10 | — | 0490-tools-2.js |
| prHow | 33583 | 1 | — | 0490-tools-2.js |
| unitSheet | 33586 | 10 | — | 0490-tools-2.js |
| newestLine | 33599 | 1 | — | 0490-tools-2.js |
| openToolId | 33600 | 1 | — | 0490-tools-2.js |
| open3dTry | 33601 | 7 | — | 0490-tools-2.js |
| needLine | 33608 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33609 | 36 | — | 0490-tools-2.js |
| openAppCard | 33645 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33664 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33669 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33677 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33689 | 8 | — | 0500-lists.js |
| openLists | 33697 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33707 | 47 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33771 | 2 | — | 0510-result-actions.js |
| copyActs | 33773 | 1 | — | 0510-result-actions.js |
| valueSheet | 33774 | 6 | — | 0510-result-actions.js |
| resultSheet | 33783 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33797 | 7 | — | 0510-result-actions.js |
| keepResult | 33809 | 50 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33981 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34186 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34223 | 10 | — | 0520-settings.js |
| fitBar | 34239 | 8 | — | 0520-settings.js |
| fitEntry | 34257 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34273 | 10 | — | 0520-settings.js |
| precisionSheet | 34284 | 14 | — | 0520-settings.js |
| cycle | 34298 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34324 | 5 | — | 0530-about.js |
| shareApp | 34330 | 6 | — | 0530-about.js |
| sendFeedback | 34338 | 9 | — | 0530-about.js |
| openAbout | 34347 | 51 | — | 0530-about.js |
| loadLicenses | 34399 | 10 | — | 0530-about.js |
| openLicenses | 34409 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34439 | 1 | — | 0540-pro.js |
| proPrompt | 34445 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34482 | 5 | — | 0540-pro.js |
| openTerms | 34490 | 1 | — | 0540-pro.js |
| cautionLine | 34496 | 4 | — | 0540-pro.js |
| joinSentences | 34501 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34506 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34518 | 1 | — | 0540-pro.js |
| PRO_LINE | 34520 | 24 | — | 0540-pro.js |
| PRO_INFO | 34545 | 32 | — | 0540-pro.js |
| proFeatures | 34581 | 7 | — | 0540-pro.js |
| proIco | 34611 | 6 | — | 0540-pro.js |
| freeFeatures | 34618 | 6 | — | 0540-pro.js |
| openPro | 34624 | 7 | — | 0540-pro.js |
| proStrip | 34635 | 18 | — | 0540-pro.js |
| fillPro | 34653 | 78 | — | 0540-pro.js |
| buyPro | 34731 | 4 | — | 0540-pro.js |
| restorePro | 34735 | 5 | — | 0540-pro.js |
| proChanged | 34741 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34757 | 30 | — | 0550-export.js |
| plainNumber | 34792 | 4 | — | 0550-export.js |
| clearHistImport | 34804 | 4 | histImport | 0550-export.js |
| importHistory | 34808 | 6 | histImport | 0550-export.js |
| csvContext | 34829 | 6 | — | 0550-export.js |
| readContext | 34835 | 13 | — | 0550-export.js |
| mapSnapshot | 34848 | 1 | — | 0550-export.js |
| fitFormOk | 34853 | 1 | — | 0550-export.js |
| histArith | 34859 | 28 | — | 0550-export.js |
| histValueOk | 34887 | 1 | — | 0550-export.js |
| histDec | 34895 | 1 | — | 0550-export.js |
| histKindCell | 34903 | 1 | — | 0550-export.js |
| histValueCell | 34910 | 1 | — | 0550-export.js |
| histSolFits | 34913 | 9 | — | 0550-export.js |
| histValueFits | 34925 | 21 | — | 0550-export.js |
| histToolFromFile | 34950 | 15 | — | 0550-export.js |
| histKeyExpr | 34966 | 1 | — | 0550-export.js |
| histFromComma | 34968 | 7 | — | 0550-export.js |
| histFromFile | 34979 | 6 | — | 0550-export.js |
| histExprFromFile | 34988 | 4 | — | 0550-export.js |
| histMinute | 34994 | 1 | — | 0550-export.js |
| histFileSame | 35007 | 23 | — | 0550-export.js |
| histAnswerKey | 35033 | 6 | — | 0550-export.js |
| histSameLine | 35042 | 2 | — | 0550-export.js |
| renumberRead | 35048 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35063 | 6 | — | 0550-export.js |
| parseHistoryFile | 35070 | 91 | — | 0550-export.js |
| histCsvKey | 35186 | 1 | — | 0550-export.js |
| readHistoryFile | 35195 | 85 | histPinned | 0550-export.js |
| historyFileText | 35284 | 1 | — | 0550-export.js |
| exportHistory | 35287 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35318 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35323 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35331 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35341 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35347 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35356 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35374 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35404 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35427 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35434 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35469 | 7 | — | 0570-back-pause.js |
| resetKeys | 35480 | 5 | — | 0570-back-pause.js |
| resetSheet | 35485 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35510 | 12 | — | 0570-back-pause.js |
| undoReady | 35524 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35528 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35530 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35533 | 7 | — | 0570-back-pause.js |
| resetAll | 35540 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35570 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35579 | 23 | — | 0570-back-pause.js |
| defsOf | 35602 | 1 | — | 0570-back-pause.js |
| namesGone | 35604 | 10 | — | 0570-back-pause.js |
| putBackLater | 35617 | 7 | — | 0570-back-pause.js |
| lostSheet | 35626 | 10 | — | 0570-back-pause.js |
| resetUndo | 35636 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35697 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35706 | 4 | — | 0570-back-pause.js |
| plainObj | 35710 | 1 | — | 0570-back-pause.js |
| keptInner | 35712 | 1 | — | 0570-back-pause.js |
| nameOk | 35714 | 1 | — | 0570-back-pause.js |
| textOk | 35715 | 1 | — | 0570-back-pause.js |
| defVarOk | 35716 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35717 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35720 | 2 | — | 0570-back-pause.js |
| backupValue | 35723 | 56 | — | 0570-back-pause.js |
| backupCheck | 35782 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35831 | 4 | — | 0570-back-pause.js |
| utf8Size | 35856 | 10 | — | 0570-back-pause.js |
| megabytes | 35866 | 1 | — | 0570-back-pause.js |
| groupedInt | 35867 | 1 | — | 0570-back-pause.js |
| backupOver | 35869 | 35 | — | 0570-back-pause.js |
| backupData | 35905 | 24 | — | 0570-back-pause.js |
| backupExport | 35929 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35966 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35980 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35998 | 13 | — | 0570-back-pause.js |
| backupArrived | 36012 | 7 | — | 0570-back-pause.js |
| backupSheet | 36020 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36050 | 1 | — | 0570-back-pause.js |
| defineEach | 36052 | 12 | — | 0570-back-pause.js |
| backupApply | 36064 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36113 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36114 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36147 | 3 | — | 0580-boot.js |
| activeSkin | 36150 | 1 | — | 0580-boot.js |
| skinFace | 36152 | 6 | — | 0580-boot.js |
| openSettingAt | 36159 | 8 | — | 0580-boot.js |
| openThemes | 36168 | 5 | — | 0580-boot.js |
| closeSkinTip | 36178 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36179 | 21 | skinTip | 0580-boot.js |
| tellBars | 36203 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36213 | 7 | — | 0580-boot.js |
| addKeyHint | 36221 | 4 | — | 0580-boot.js |
| syncKeyHints | 36225 | 6 | — | 0580-boot.js |
| fitKeyHints | 36233 | 13 | — | 0580-boot.js |
| applyTheme | 36247 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36278 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36302 | 20 | — | 0580-boot.js |
| chooseLanguage | 36325 | 5 | — | 0580-boot.js |
| langAutoLabel | 36331 | 5 | — | 0580-boot.js |
| langAutoNote | 36336 | 1 | — | 0580-boot.js |
| setLanguage | 36337 | 25 | — | 0580-boot.js |
| boot | 36386 | 28 | — | 0580-boot.js |
| startupMark | 36419 | 8 | — | 0580-boot.js |
| startEngine | 36427 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
