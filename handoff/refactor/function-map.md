# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,399、ページの関数の一番上の関数 1,591、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22638 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30437 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29469 | 668 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24023 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22382 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5131 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27328 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25449 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16194 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33899 | 202 | settings | 0520-settings.js |
| openPlot | 13314 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21468 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24667 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32170 | 193 | tools | 0480-tools-1.js |
| openWhole | 8792 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18787 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20461 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19552 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16417 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21260 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31174 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 29069 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11098 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25756 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31928 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16982 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15939 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15694 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13991 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20934 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11260 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1559 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2550 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27561 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1433 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10532 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1566 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2056 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2291 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25929 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7929 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2515 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26057 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29342 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1563 | 46 | 2 | keepLine, releaseKept |
| histSel | 1541 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1568 | 7 | 2 | liveCell, liveCellOff |
| page | 1850 | 7 | 2 | setPage, settingsChanged |
| sugData | 12171 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36027 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1541 | 4 | 2 | closeNews, showNews |
| memory | 1543 | 4 | 2 | memAdd, memOp |
| fromBand | 1569 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5108 | 3 | 2 | commit, commitWork |
| stopping | 5108 | 3 | 2 | commit, commitWork |
| skinTip | 36092 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1541 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1568 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1639 | 2 | 2 | autoFold, foldKeys |
| refitT | 666 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 747 | 1 | 2 | openSettings, saveSettings |
| livePending | 1567 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5108 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11631 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12171 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34716 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26772 | 4 | 1 | digitsMark |
| histReveal | 1572 | 3 | 1 | revealHistLine |
| pinch | 1699 | 3 | 1 | bindPinch |
| engineName | 34229 | 3 | 1 | startEngine |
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
| bigGet | 7716 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7719 | 1 | — | 0120-giac-3.js |
| bigTried | 7720 | 1 | — | 0120-giac-3.js |
| hpGet | 7721 | 1 | — | 0120-giac-3.js |
| selUnc | 7725 | 5 | — | 0120-giac-3.js |
| lineUsable | 7731 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7733 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7737 | 5 | — | 0120-giac-3.js |
| refApprox | 7743 | 10 | — | 0120-giac-3.js |
| refineRefs | 7757 | 30 | — | 0120-giac-3.js |
| lineAgain | 7792 | 1 | — | 0120-giac-3.js |
| bigExact | 7793 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7835 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7847 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7853 | 4 | — | 0120-giac-3.js |
| insertResult | 7858 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7896 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7905 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7907 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7913 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7914 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7922 | 1 | — | 0120-giac-3.js |
| renderHistory | 7930 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7969 | 4 | — | 0120-giac-3.js |
| drawOlder | 7973 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7988 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7992 | 12 | — | 0120-giac-3.js |
| historyItem | 8005 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8068 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8094 | 16 | — | 0120-giac-3.js |
| oneItems | 8116 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8117 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8118 | 11 | — | 0120-giac-3.js |
| oneLines | 8129 | 14 | — | 0120-giac-3.js |
| edgeFade | 8145 | 6 | — | 0120-giac-3.js |
| fadeSel | 8155 | 1 | — | 0120-giac-3.js |
| fadesIn | 8156 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8169 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8178 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8204 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8255 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8256 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8264 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8298 | 92 | — | 0120-giac-3.js |
| functionOfX | 8393 | 8 | — | 0120-giac-3.js |
| outerParens | 8402 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8421 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8480 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8490 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8500 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8513 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8517 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8529 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8541 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8544 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8564 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8570 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8571 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8578 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8607 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8608 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8612 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8632 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8745 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8792 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8981 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9046 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9078 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9098 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10210 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10222 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10245 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10248 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10252 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10269 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10273 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10274 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10286 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10297 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10359 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10398 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10516 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10558 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10565 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10566 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10579 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10580 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10581 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10587 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10613 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10621 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10687 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10729 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10738 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10747 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10756 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10766 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10780 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10796 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10801 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10813 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10814 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10815 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10817 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10820 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10827 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10839 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10840 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10842 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10851 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10854 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10865 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10866 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10883 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10899 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10914 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10928 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10929 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10931 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10978 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10996 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11004 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11025 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11026 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11037 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11050 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11084 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11098 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11252 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11261 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11279 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11288 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11309 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11315 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11336 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11342 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11352 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11367 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11399 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11404 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11443 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11472 | 17 | — | 0150-a-line-of-the.js |
| panel | 11491 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11536 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11603 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11611 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11632 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11637 | 14 | — | 0160-examples.js |
| runStarter | 11651 | 6 | nextOpts | 0160-examples.js |
| useExample | 11801 | 5 | — | 0160-examples.js |
| openExamples | 11806 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11840 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11875 | 7 | — | 0170-catalogs.js |
| catName | 11919 | 1 | — | 0170-catalogs.js |
| openCatalog | 12038 | 73 | — | 0170-catalogs.js |
| catalogRow | 12111 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12144 | 11 | — | 0170-catalogs.js |
| useItem | 12155 | 5 | — | 0170-catalogs.js |
| unitText | 12197 | 5 | — | 0170-catalogs.js |
| loadSugData | 12202 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12209 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12237 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12253 | 15 | — | 0170-catalogs.js |
| unitsIn | 12270 | 14 | — | 0170-catalogs.js |
| unitNote | 12284 | 1 | — | 0170-catalogs.js |
| conversionChips | 12286 | 13 | — | 0170-catalogs.js |
| nameChips | 12301 | 40 | — | 0170-catalogs.js |
| unitCategory | 12342 | 4 | — | 0170-catalogs.js |
| showSuggest | 12346 | 11 | — | 0170-catalogs.js |
| applySuggest | 12358 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12379 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12421 | 62 | — | 0170-catalogs.js |
| argContext | 12488 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12506 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12542 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12570 | 1 | — | 0180-plot.js |
| topParts | 12572 | 12 | — | 0180-plot.js |
| topEquals | 12585 | 9 | — | 0180-plot.js |
| lineItems | 12597 | 28 | — | 0180-plot.js |
| equal2dKey | 12629 | 1 | — | 0180-plot.js |
| equal2dFor | 12630 | 9 | — | 0180-plot.js |
| plotItems | 12639 | 7 | — | 0180-plot.js |
| itemDefines | 12649 | 1 | — | 0180-plot.js |
| boxKind | 12663 | 1 | — | 0180-plot.js |
| tRange | 12665 | 1 | — | 0180-plot.js |
| sampleCurve | 12667 | 27 | — | 0180-plot.js |
| marchCells | 12696 | 48 | — | 0180-plot.js |
| gridAxis | 12744 | 1 | — | 0180-plot.js |
| computeImplicit | 12746 | 50 | — | 0180-plot.js |
| implicitWindow | 12797 | 8 | — | 0180-plot.js |
| shownExpr | 12808 | 1 | — | 0180-plot.js |
| setItems | 12809 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12849 | 1 | — | 0190-sliders.js |
| sliderLetters | 12851 | 13 | — | 0190-sliders.js |
| withSliders | 12865 | 4 | — | 0190-sliders.js |
| sliderOf | 12872 | 9 | — | 0190-sliders.js |
| sliderSet | 12881 | 5 | — | 0190-sliders.js |
| sliderNum | 12887 | 5 | — | 0190-sliders.js |
| sliderValues | 12892 | 5 | — | 0190-sliders.js |
| sliderShown | 12897 | 1 | — | 0190-sliders.js |
| sliderBox | 12900 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13026 | 22 | — | 0190-sliders.js |
| sliderGif | 13050 | 39 | — | 0190-sliders.js |
| frameWithBand | 13090 | 12 | — | 0190-sliders.js |
| closedCurve | 13104 | 6 | — | 0190-sliders.js |
| selfCrossings | 13116 | 35 | — | 0190-sliders.js |
| crossesItself | 13151 | 38 | — | 0190-sliders.js |
| overlapShare | 13192 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13228 | 1 | — | 0190-sliders.js |
| curveValue | 13229 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13243 | 23 | — | 0190-sliders.js |
| computeCurves | 13266 | 9 | — | 0190-sliders.js |
| curvesBox | 13276 | 8 | — | 0190-sliders.js |
| drawCurves | 13284 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13304 | 10 | — | 0190-sliders.js |
| openPlot | 13314 | 197 | — | 0190-sliders.js |
| openPlotWith | 13519 | 30 | — | 0190-sliders.js |
| askEngine | 13555 | 4 | — | 0190-sliders.js |
| numValue | 13563 | 4 | — | 0190-sliders.js |
| exactText | 13568 | 4 | — | 0190-sliders.js |
| applyPending | 13573 | 45 | — | 0190-sliders.js |
| compute | 13618 | 92 | — | 0190-sliders.js |
| autoView | 13710 | 50 | — | 0190-sliders.js |
| ctlRoom | 13761 | 4 | — | 0190-sliders.js |
| withoutRoom | 13766 | 5 | — | 0190-sliders.js |
| gifRoom | 13772 | 5 | — | 0190-sliders.js |
| niceStep | 13777 | 6 | — | 0190-sliders.js |
| engineNum | 13784 | 3 | — | 0190-sliders.js |
| fmt | 13788 | 7 | — | 0190-sliders.js |
| gridValues | 13797 | 8 | — | 0190-sliders.js |
| viewOk | 13806 | 4 | — | 0190-sliders.js |
| draw | 13810 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13921 | 27 | — | 0190-sliders.js |
| shortValue | 13950 | 10 | — | 0190-sliders.js |
| zoom | 13960 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13991 | 134 | — | 0190-sliders.js |
| showPoint | 14125 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14151 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14200 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14201 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14206 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14222 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14226 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14227 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14242 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14269 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14279 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14300 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14352 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14356 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14357 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14359 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14368 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14379 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14390 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14401 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14426 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14441 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14462 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14469 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14476 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14495 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14513 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14515 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14528 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14555 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14557 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14562 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14575 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14583 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14585 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14604 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14627 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14633 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14641 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14660 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14691 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14703 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14716 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14718 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14723 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14729 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14730 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14732 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14733 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14740 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14758 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14785 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14853 | 56 | — | 0230-area.js |
| syncAreaBox | 14910 | 8 | — | 0230-area.js |
| setAreaOpen | 14920 | 11 | — | 0230-area.js |
| revToggled | 14933 | 11 | — | 0230-area.js |
| revFailed | 14952 | 6 | — | 0230-area.js |
| revLit | 14958 | 1 | — | 0230-area.js |
| revTo3d | 14959 | 25 | — | 0230-area.js |
| revHint | 14986 | 13 | — | 0230-area.js |
| revReady | 15001 | 7 | — | 0230-area.js |
| buildShapes | 15012 | 27 | — | 0230-area.js |
| buildShapes2d | 15039 | 1 | — | 0230-area.js |
| drawShape2d | 15042 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15053 | 19 | — | 0230-area.js |
| areaG | 15072 | 1 | — | 0230-area.js |
| areaTyped | 15076 | 1 | — | 0230-area.js |
| areaPairChanged | 15077 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15144 | 16 | — | 0230-area.js |
| findCrossings | 15164 | 34 | — | 0230-area.js |
| crossingsOver | 15201 | 12 | — | 0230-area.js |
| niceNumber | 15215 | 14 | — | 0230-area.js |
| short | 15229 | 1 | — | 0230-area.js |
| numberPart | 15231 | 4 | — | 0230-area.js |
| splitRoots | 15236 | 8 | — | 0230-area.js |
| computeArea | 15247 | 10 | — | 0230-area.js |
| areaKey | 15258 | 4 | — | 0230-area.js |
| showAreaMode | 15262 | 7 | — | 0230-area.js |
| setAreaMode | 15269 | 11 | — | 0230-area.js |
| revealArea | 15281 | 9 | — | 0230-area.js |
| computeAreaOnly | 15291 | 75 | — | 0230-area.js |
| seriesY | 15368 | 11 | — | 0230-area.js |
| drawArea | 15379 | 88 | — | 0230-area.js |
| fmtK | 15468 | 5 | — | 0230-area.js |
| revState | 15474 | 4 | — | 0230-area.js |
| revUndoable | 15478 | 12 | — | 0230-area.js |
| revRestore | 15490 | 7 | — | 0230-area.js |
| revOpen | 15498 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15517 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15518 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15520 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15525 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15537 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15540 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15554 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15588 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15595 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15603 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15623 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15633 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15637 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15692 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15694 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15832 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15859 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15939 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16083 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16115 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16128 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16144 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16145 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16147 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16159 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16172 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16179 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16183 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16194 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16400 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16417 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16583 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16601 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16604 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16628 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16648 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16655 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16680 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16693 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16759 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16873 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16908 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16921 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16951 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16973 | 1 | — | 0260-volume.js |
| shapeTo3d | 16975 | 7 | — | 0260-volume.js |
| buildVolume3d | 16982 | 143 | — | 0260-volume.js |
| volumeAuto | 17127 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17139 | 6 | — | 0260-volume.js |
| drawSphere | 17147 | 25 | — | 0260-volume.js |
| clearVolume | 17173 | 8 | — | 0260-volume.js |
| setVolumeShade | 17183 | 15 | — | 0260-volume.js |
| solidNow | 17206 | 7 | — | 0260-volume.js |
| showSolidValues | 17213 | 17 | — | 0260-volume.js |
| solidRefresh | 17231 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17236 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17243 | 30 | — | 0260-volume.js |
| volumeSetup | 17274 | 10 | — | 0260-volume.js |
| realRegion | 17294 | 10 | — | 0260-volume.js |
| findRealRegion | 17304 | 58 | — | 0260-volume.js |
| signChanges | 17363 | 9 | — | 0260-volume.js |
| polar | 17372 | 1 | — | 0260-volume.js |
| regionExpr | 17375 | 6 | — | 0260-volume.js |
| regionNumeric | 17383 | 10 | — | 0260-volume.js |
| regionDigits | 17394 | 1 | — | 0260-volume.js |
| regionExact | 17400 | 1 | — | 0260-volume.js |
| regionIntegral | 17403 | 9 | — | 0260-volume.js |
| aboutValue | 17413 | 1 | — | 0260-volume.js |
| computeVolume | 17416 | 32 | — | 0260-volume.js |
| encOffer | 17451 | 9 | — | 0260-volume.js |
| computeSurface | 17462 | 64 | — | 0260-volume.js |
| encD | 17549 | 1 | — | 0260-volume.js |
| encGrid | 17551 | 5 | — | 0260-volume.js |
| encParts | 17557 | 22 | — | 0260-volume.js |
| encEdge | 17581 | 14 | — | 0260-volume.js |
| nearSimples | 17596 | 12 | — | 0260-volume.js |
| nearSimple | 17608 | 1 | — | 0260-volume.js |
| shiftSq | 17610 | 1 | — | 0260-volume.js |
| encValues | 17612 | 1 | — | 0260-volume.js |
| encRound | 17614 | 39 | — | 0260-volume.js |
| encRect | 17655 | 33 | — | 0260-volume.js |
| encSum | 17690 | 28 | — | 0260-volume.js |
| encNumeric | 17720 | 6 | — | 0260-volume.js |
| encText | 17727 | 12 | — | 0260-volume.js |
| encExpr | 17741 | 13 | — | 0260-volume.js |
| encIntegral | 17756 | 20 | — | 0260-volume.js |
| encRegion | 17779 | 34 | — | 0260-volume.js |
| computeEnclosed | 17814 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17904 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17905 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17918 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17930 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17951 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17953 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18052 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18124 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18141 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18141 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18143 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18150 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18165 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18173 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18179 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18213 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18223 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18235 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18319 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18325 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18334 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18407 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18409 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18418 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18443 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18474 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18540 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18560 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18573 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18584 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18585 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18591 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18641 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18642 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18648 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18672 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18681 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18712 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18719 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18722 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18729 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18747 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18751 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18774 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18781 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18786 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18787 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18970 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18983 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19033 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19041 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19057 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19091 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19109 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19110 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19117 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19123 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19135 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19140 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19155 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19174 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19195 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19245 | 10 | — | 0290-3d-plot-1.js |
| labText | 19256 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19259 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19260 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19271 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19286 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19291 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19310 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19325 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19354 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19356 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19358 | 1 | — | 0290-3d-plot-1.js |
| digits | 19360 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19370 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19374 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19381 | 29 | — | 0290-3d-plot-1.js |
| digText | 19411 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19420 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19422 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19424 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19428 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19440 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19520 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19529 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19545 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19552 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19721 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19748 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19777 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19798 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19810 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19823 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19836 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19896 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19899 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19928 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20006 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20037 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20079 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20125 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20132 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20138 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20147 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20152 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20158 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20159 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20160 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20164 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20165 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20166 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20174 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20226 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20250 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20307 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20337 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20368 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20392 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20399 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20454 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20461 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20672 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20691 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20734 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20737 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20738 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20740 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20744 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20750 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20865 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20914 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20934 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21069 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21082 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21139 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21260 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21425 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21468 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21668 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21689 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21691 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21702 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21721 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21752 | 1 | — | 0310-3d-plot-3.js |
| pp | 21754 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21757 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21764 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21774 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21781 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21819 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21859 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21867 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21874 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21904 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21906 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21913 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21930 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21944 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22019 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22134 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22204 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22233 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22286 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22311 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22370 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22382 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22634 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22638 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23421 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23434 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23455 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23486 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23706 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23707 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23709 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23718 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23719 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23721 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23724 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23725 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23731 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23742 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23743 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23756 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23789 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23803 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23823 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23846 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23870 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23891 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23906 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23926 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23951 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23961 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23984 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 23997 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24023 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24552 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24558 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24560 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24579 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24637 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24641 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24647 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24655 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24667 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24869 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24872 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24875 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24876 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24877 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24903 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24910 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24922 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24931 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24951 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24974 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24980 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24984 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25003 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25041 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25085 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25119 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25121 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25122 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25128 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25130 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25142 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25155 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25167 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25178 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25197 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25210 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25232 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25239 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25251 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25256 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25301 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25329 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25344 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25381 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25449 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25660 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25685 | 14 | — | 0380-user-definitions.js |
| noteNames | 25700 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25716 | 26 | — | 0380-user-definitions.js |
| renameDef | 25746 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25755 | 1 | — | 0380-user-definitions.js |
| openDefs | 25756 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25903 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25911 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25930 | 9 | — | 0390-exchange-rates.js |
| openRates | 25939 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25973 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25983 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25984 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25993 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26004 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26014 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26058 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26079 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26091 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26104 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26117 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26118 | 28 | — | 0400-history-search-selection.js |
| selKey | 26151 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26152 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26176 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26201 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26209 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26237 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26245 | 12 | — | 0400-history-search-selection.js |
| selMore | 26257 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26330 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26335 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26347 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26348 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26364 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26373 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26398 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26423 | 12 | — | 0410-memory-keys.js |
| showMemory | 26435 | 6 | — | 0410-memory-keys.js |
| memOp | 26447 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26464 | 3 | — | 0410-memory-keys.js |
| memAdd | 26467 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26517 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26534 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26544 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26550 | 5 | — | 0420-what-is-new.js |
| closeNews | 26557 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26558 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26603 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26626 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26627 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26630 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26641 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26643 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26672 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26682 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26687 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26696 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26746 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26748 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26764 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26773 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26782 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26800 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26822 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26840 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26849 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26866 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26869 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26875 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26884 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26894 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26905 | 22 | — | 0430-display-digits-per-screen.js |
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
| cardExample | 33195 | 18 | — | 0490-tools-2.js |
| cardSection | 33213 | 1 | — | 0490-tools-2.js |
| symLearned | 33230 | 1 | — | 0490-tools-2.js |
| symDictInto | 33231 | 26 | — | 0490-tools-2.js |
| symExample | 33259 | 5 | — | 0490-tools-2.js |
| symSlider | 33265 | 25 | — | 0490-tools-2.js |
| openSymCard | 33291 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33318 | 33 | — | 0490-tools-2.js |
| openCard | 33352 | 34 | — | 0490-tools-2.js |
| autoArgs | 33387 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33397 | 27 | — | 0490-tools-2.js |
| keyWhere | 33428 | 8 | — | 0490-tools-2.js |
| howShown | 33436 | 1 | — | 0490-tools-2.js |
| howGo | 33437 | 1 | — | 0490-tools-2.js |
| howRow | 33438 | 9 | — | 0490-tools-2.js |
| cardForLine | 33448 | 24 | — | 0490-tools-2.js |
| cardKeys | 33473 | 1 | — | 0490-tools-2.js |
| cardHow | 33478 | 7 | — | 0490-tools-2.js |
| lsE | 33486 | 1 | — | 0490-tools-2.js |
| lsS | 33487 | 1 | — | 0490-tools-2.js |
| lessonFill | 33498 | 10 | — | 0490-tools-2.js |
| prHow | 33509 | 1 | — | 0490-tools-2.js |
| unitSheet | 33512 | 10 | — | 0490-tools-2.js |
| newestLine | 33525 | 1 | — | 0490-tools-2.js |
| openToolId | 33526 | 1 | — | 0490-tools-2.js |
| open3dTry | 33527 | 7 | — | 0490-tools-2.js |
| needLine | 33534 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33535 | 36 | — | 0490-tools-2.js |
| openAppCard | 33571 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33590 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33595 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33603 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33615 | 8 | — | 0500-lists.js |
| openLists | 33623 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33633 | 45 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33695 | 2 | — | 0510-result-actions.js |
| copyActs | 33697 | 1 | — | 0510-result-actions.js |
| valueSheet | 33698 | 6 | — | 0510-result-actions.js |
| resultSheet | 33706 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33720 | 7 | — | 0510-result-actions.js |
| keepResult | 33732 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33899 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34101 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34138 | 10 | — | 0520-settings.js |
| fitBar | 34154 | 8 | — | 0520-settings.js |
| fitEntry | 34172 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34188 | 10 | — | 0520-settings.js |
| precisionSheet | 34199 | 14 | — | 0520-settings.js |
| cycle | 34213 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34239 | 5 | — | 0530-about.js |
| shareApp | 34245 | 6 | — | 0530-about.js |
| sendFeedback | 34253 | 9 | — | 0530-about.js |
| openAbout | 34262 | 51 | — | 0530-about.js |
| loadLicenses | 34314 | 10 | — | 0530-about.js |
| openLicenses | 34324 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34354 | 1 | — | 0540-pro.js |
| proPrompt | 34360 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34397 | 5 | — | 0540-pro.js |
| openTerms | 34405 | 1 | — | 0540-pro.js |
| cautionLine | 34411 | 4 | — | 0540-pro.js |
| joinSentences | 34416 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34421 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34433 | 1 | — | 0540-pro.js |
| PRO_LINE | 34435 | 24 | — | 0540-pro.js |
| PRO_INFO | 34460 | 32 | — | 0540-pro.js |
| proFeatures | 34496 | 7 | — | 0540-pro.js |
| proIco | 34526 | 6 | — | 0540-pro.js |
| freeFeatures | 34533 | 6 | — | 0540-pro.js |
| openPro | 34539 | 7 | — | 0540-pro.js |
| proStrip | 34550 | 18 | — | 0540-pro.js |
| fillPro | 34568 | 78 | — | 0540-pro.js |
| buyPro | 34646 | 4 | — | 0540-pro.js |
| restorePro | 34650 | 5 | — | 0540-pro.js |
| proChanged | 34656 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34672 | 30 | — | 0550-export.js |
| plainNumber | 34707 | 4 | — | 0550-export.js |
| clearHistImport | 34719 | 4 | histImport | 0550-export.js |
| importHistory | 34723 | 6 | histImport | 0550-export.js |
| csvContext | 34744 | 6 | — | 0550-export.js |
| readContext | 34750 | 13 | — | 0550-export.js |
| mapSnapshot | 34763 | 1 | — | 0550-export.js |
| fitFormOk | 34768 | 1 | — | 0550-export.js |
| histArith | 34774 | 28 | — | 0550-export.js |
| histValueOk | 34802 | 1 | — | 0550-export.js |
| histDec | 34810 | 1 | — | 0550-export.js |
| histKindCell | 34818 | 1 | — | 0550-export.js |
| histValueCell | 34825 | 1 | — | 0550-export.js |
| histSolFits | 34828 | 9 | — | 0550-export.js |
| histValueFits | 34840 | 21 | — | 0550-export.js |
| histToolFromFile | 34865 | 15 | — | 0550-export.js |
| histKeyExpr | 34881 | 1 | — | 0550-export.js |
| histFromComma | 34883 | 7 | — | 0550-export.js |
| histFromFile | 34894 | 6 | — | 0550-export.js |
| histExprFromFile | 34903 | 4 | — | 0550-export.js |
| histMinute | 34909 | 1 | — | 0550-export.js |
| histFileSame | 34922 | 23 | — | 0550-export.js |
| histAnswerKey | 34948 | 6 | — | 0550-export.js |
| histSameLine | 34957 | 2 | — | 0550-export.js |
| renumberRead | 34963 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34978 | 6 | — | 0550-export.js |
| parseHistoryFile | 34985 | 91 | — | 0550-export.js |
| histCsvKey | 35101 | 1 | — | 0550-export.js |
| readHistoryFile | 35110 | 85 | histPinned | 0550-export.js |
| historyFileText | 35199 | 1 | — | 0550-export.js |
| exportHistory | 35202 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35233 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35238 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35246 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35256 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35262 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35271 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35289 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35319 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35342 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35349 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35384 | 7 | — | 0570-back-pause.js |
| resetKeys | 35395 | 5 | — | 0570-back-pause.js |
| resetSheet | 35400 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35425 | 12 | — | 0570-back-pause.js |
| undoReady | 35439 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35443 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35445 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35448 | 7 | — | 0570-back-pause.js |
| resetAll | 35455 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35485 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35494 | 23 | — | 0570-back-pause.js |
| defsOf | 35517 | 1 | — | 0570-back-pause.js |
| namesGone | 35519 | 10 | — | 0570-back-pause.js |
| putBackLater | 35532 | 7 | — | 0570-back-pause.js |
| lostSheet | 35541 | 10 | — | 0570-back-pause.js |
| resetUndo | 35551 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35612 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35621 | 4 | — | 0570-back-pause.js |
| plainObj | 35625 | 1 | — | 0570-back-pause.js |
| keptInner | 35627 | 1 | — | 0570-back-pause.js |
| nameOk | 35629 | 1 | — | 0570-back-pause.js |
| textOk | 35630 | 1 | — | 0570-back-pause.js |
| defVarOk | 35631 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35632 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35635 | 2 | — | 0570-back-pause.js |
| backupValue | 35638 | 56 | — | 0570-back-pause.js |
| backupCheck | 35697 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35746 | 4 | — | 0570-back-pause.js |
| utf8Size | 35771 | 10 | — | 0570-back-pause.js |
| megabytes | 35781 | 1 | — | 0570-back-pause.js |
| groupedInt | 35782 | 1 | — | 0570-back-pause.js |
| backupOver | 35784 | 35 | — | 0570-back-pause.js |
| backupData | 35820 | 24 | — | 0570-back-pause.js |
| backupExport | 35844 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35881 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35895 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35913 | 13 | — | 0570-back-pause.js |
| backupArrived | 35927 | 7 | — | 0570-back-pause.js |
| backupSheet | 35935 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35965 | 1 | — | 0570-back-pause.js |
| defineEach | 35967 | 12 | — | 0570-back-pause.js |
| backupApply | 35979 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36028 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36029 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36062 | 3 | — | 0580-boot.js |
| activeSkin | 36065 | 1 | — | 0580-boot.js |
| skinFace | 36067 | 6 | — | 0580-boot.js |
| openSettingAt | 36074 | 8 | — | 0580-boot.js |
| openThemes | 36083 | 5 | — | 0580-boot.js |
| closeSkinTip | 36093 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36094 | 21 | skinTip | 0580-boot.js |
| tellBars | 36118 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36128 | 7 | — | 0580-boot.js |
| addKeyHint | 36136 | 4 | — | 0580-boot.js |
| syncKeyHints | 36140 | 6 | — | 0580-boot.js |
| fitKeyHints | 36148 | 13 | — | 0580-boot.js |
| applyTheme | 36162 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36193 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36217 | 20 | — | 0580-boot.js |
| chooseLanguage | 36240 | 5 | — | 0580-boot.js |
| langAutoLabel | 36246 | 5 | — | 0580-boot.js |
| langAutoNote | 36251 | 1 | — | 0580-boot.js |
| setLanguage | 36252 | 25 | — | 0580-boot.js |
| boot | 36301 | 28 | — | 0580-boot.js |
| startupMark | 36334 | 8 | — | 0580-boot.js |
| startEngine | 36342 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
