# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,425、ページの関数の一番上の関数 1,591、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22651 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30455 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29484 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24036 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22395 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5131 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27343 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25462 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33922 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16207 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13322 | 200 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21481 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24680 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32188 | 193 | tools | 0480-tools-1.js |
| openWhole | 8792 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18800 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20474 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19565 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16430 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21273 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31192 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 29084 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11100 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25771 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31946 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16995 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15952 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15707 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14002 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20947 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11262 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1559 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2550 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27576 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1433 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10534 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1566 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2056 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2291 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25944 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7929 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2515 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26072 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29357 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1563 | 46 | 2 | keepLine, releaseKept |
| histSel | 1541 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1568 | 7 | 2 | liveCell, liveCellOff |
| page | 1850 | 7 | 2 | setPage, settingsChanged |
| sugData | 12173 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36053 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1541 | 4 | 2 | closeNews, showNews |
| memory | 1543 | 4 | 2 | memAdd, memOp |
| fromBand | 1569 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5108 | 3 | 2 | commit, commitWork |
| stopping | 5108 | 3 | 2 | commit, commitWork |
| skinTip | 36118 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1541 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1568 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1639 | 2 | 2 | autoFold, foldKeys |
| refitT | 666 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 747 | 1 | 2 | openSettings, saveSettings |
| livePending | 1567 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5108 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11633 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12173 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34742 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26787 | 4 | 1 | digitsMark |
| histReveal | 1572 | 3 | 1 | revealHistLine |
| pinch | 1699 | 3 | 1 | bindPinch |
| engineName | 34255 | 3 | 1 | startEngine |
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
| openSteps | 10398 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10518 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10560 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10567 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10568 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10581 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10582 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10583 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10589 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10615 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10623 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10689 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10731 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10740 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10749 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10758 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10768 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10782 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10798 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10803 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10815 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10816 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10817 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10819 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10822 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10829 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10841 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10842 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10844 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10853 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10856 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10867 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10868 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10885 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10901 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10916 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10930 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10931 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10933 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10980 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10998 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11006 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11027 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11028 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11039 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11052 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11086 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11100 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11254 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11263 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11281 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11290 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11311 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11317 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11338 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11344 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11354 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11369 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11401 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11406 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11445 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11474 | 17 | — | 0150-a-line-of-the.js |
| panel | 11493 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11538 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11605 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11613 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11634 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11639 | 14 | — | 0160-examples.js |
| runStarter | 11653 | 6 | nextOpts | 0160-examples.js |
| useExample | 11803 | 5 | — | 0160-examples.js |
| openExamples | 11808 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11842 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11877 | 7 | — | 0170-catalogs.js |
| catName | 11921 | 1 | — | 0170-catalogs.js |
| openCatalog | 12040 | 73 | — | 0170-catalogs.js |
| catalogRow | 12113 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12146 | 11 | — | 0170-catalogs.js |
| useItem | 12157 | 5 | — | 0170-catalogs.js |
| unitText | 12199 | 5 | — | 0170-catalogs.js |
| loadSugData | 12204 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12211 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12239 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12255 | 15 | — | 0170-catalogs.js |
| unitsIn | 12272 | 14 | — | 0170-catalogs.js |
| unitNote | 12286 | 1 | — | 0170-catalogs.js |
| conversionChips | 12288 | 13 | — | 0170-catalogs.js |
| nameChips | 12303 | 40 | — | 0170-catalogs.js |
| unitCategory | 12344 | 4 | — | 0170-catalogs.js |
| showSuggest | 12348 | 11 | — | 0170-catalogs.js |
| applySuggest | 12360 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12381 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12423 | 62 | — | 0170-catalogs.js |
| argContext | 12490 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12508 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12544 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12572 | 1 | — | 0180-plot.js |
| topParts | 12574 | 12 | — | 0180-plot.js |
| topEquals | 12587 | 9 | — | 0180-plot.js |
| lineItems | 12599 | 28 | — | 0180-plot.js |
| equal2dKey | 12631 | 1 | — | 0180-plot.js |
| equal2dFor | 12632 | 9 | — | 0180-plot.js |
| plotItems | 12641 | 7 | — | 0180-plot.js |
| itemDefines | 12651 | 1 | — | 0180-plot.js |
| boxKind | 12665 | 1 | — | 0180-plot.js |
| tRange | 12667 | 1 | — | 0180-plot.js |
| sampleCurve | 12669 | 27 | — | 0180-plot.js |
| marchCells | 12698 | 48 | — | 0180-plot.js |
| gridAxis | 12746 | 1 | — | 0180-plot.js |
| computeImplicit | 12748 | 50 | — | 0180-plot.js |
| implicitWindow | 12799 | 8 | — | 0180-plot.js |
| shownExpr | 12810 | 1 | — | 0180-plot.js |
| setItems | 12811 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12852 | 1 | — | 0190-sliders.js |
| sliderLetters | 12854 | 13 | — | 0190-sliders.js |
| withSliders | 12868 | 4 | — | 0190-sliders.js |
| sliderOf | 12875 | 9 | — | 0190-sliders.js |
| sliderSet | 12884 | 5 | — | 0190-sliders.js |
| sliderNum | 12890 | 5 | — | 0190-sliders.js |
| sliderValues | 12895 | 5 | — | 0190-sliders.js |
| sliderShown | 12900 | 1 | — | 0190-sliders.js |
| sliderBox | 12903 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13029 | 22 | — | 0190-sliders.js |
| sliderGif | 13053 | 39 | — | 0190-sliders.js |
| frameWithBand | 13093 | 12 | — | 0190-sliders.js |
| closedCurve | 13107 | 6 | — | 0190-sliders.js |
| selfCrossings | 13119 | 35 | — | 0190-sliders.js |
| crossesItself | 13154 | 38 | — | 0190-sliders.js |
| overlapShare | 13195 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13231 | 1 | — | 0190-sliders.js |
| curveValue | 13232 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13248 | 23 | — | 0190-sliders.js |
| computeCurves | 13271 | 12 | — | 0190-sliders.js |
| curvesBox | 13284 | 8 | — | 0190-sliders.js |
| drawCurves | 13292 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13312 | 10 | — | 0190-sliders.js |
| openPlot | 13322 | 200 | — | 0190-sliders.js |
| openPlotWith | 13530 | 30 | — | 0190-sliders.js |
| askEngine | 13566 | 4 | — | 0190-sliders.js |
| numValue | 13574 | 4 | — | 0190-sliders.js |
| exactText | 13579 | 4 | — | 0190-sliders.js |
| applyPending | 13584 | 45 | — | 0190-sliders.js |
| compute | 13629 | 92 | — | 0190-sliders.js |
| autoView | 13721 | 50 | — | 0190-sliders.js |
| ctlRoom | 13772 | 4 | — | 0190-sliders.js |
| withoutRoom | 13777 | 5 | — | 0190-sliders.js |
| gifRoom | 13783 | 5 | — | 0190-sliders.js |
| niceStep | 13788 | 6 | — | 0190-sliders.js |
| engineNum | 13795 | 3 | — | 0190-sliders.js |
| fmt | 13799 | 7 | — | 0190-sliders.js |
| gridValues | 13808 | 8 | — | 0190-sliders.js |
| viewOk | 13817 | 4 | — | 0190-sliders.js |
| draw | 13821 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13932 | 27 | — | 0190-sliders.js |
| shortValue | 13961 | 10 | — | 0190-sliders.js |
| zoom | 13971 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14002 | 134 | — | 0190-sliders.js |
| showPoint | 14136 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14162 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14211 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14212 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14217 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14233 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14237 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14238 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14253 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14282 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14292 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14313 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14365 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14369 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14370 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14372 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14381 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14392 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14403 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14414 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14439 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14454 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14475 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14482 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14489 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14508 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14526 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14528 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14541 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14568 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14570 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14575 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14588 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14596 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14598 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14617 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14640 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14646 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14654 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14673 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14704 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14716 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14729 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14731 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14736 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14742 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14743 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14745 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14746 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14753 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14771 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14798 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14866 | 56 | — | 0230-area.js |
| syncAreaBox | 14923 | 8 | — | 0230-area.js |
| setAreaOpen | 14933 | 11 | — | 0230-area.js |
| revToggled | 14946 | 11 | — | 0230-area.js |
| revFailed | 14965 | 6 | — | 0230-area.js |
| revLit | 14971 | 1 | — | 0230-area.js |
| revTo3d | 14972 | 25 | — | 0230-area.js |
| revHint | 14999 | 13 | — | 0230-area.js |
| revReady | 15014 | 7 | — | 0230-area.js |
| buildShapes | 15025 | 27 | — | 0230-area.js |
| buildShapes2d | 15052 | 1 | — | 0230-area.js |
| drawShape2d | 15055 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15066 | 19 | — | 0230-area.js |
| areaG | 15085 | 1 | — | 0230-area.js |
| areaTyped | 15089 | 1 | — | 0230-area.js |
| areaPairChanged | 15090 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15157 | 16 | — | 0230-area.js |
| findCrossings | 15177 | 34 | — | 0230-area.js |
| crossingsOver | 15214 | 12 | — | 0230-area.js |
| niceNumber | 15228 | 14 | — | 0230-area.js |
| short | 15242 | 1 | — | 0230-area.js |
| numberPart | 15244 | 4 | — | 0230-area.js |
| splitRoots | 15249 | 8 | — | 0230-area.js |
| computeArea | 15260 | 10 | — | 0230-area.js |
| areaKey | 15271 | 4 | — | 0230-area.js |
| showAreaMode | 15275 | 7 | — | 0230-area.js |
| setAreaMode | 15282 | 11 | — | 0230-area.js |
| revealArea | 15294 | 9 | — | 0230-area.js |
| computeAreaOnly | 15304 | 75 | — | 0230-area.js |
| seriesY | 15381 | 11 | — | 0230-area.js |
| drawArea | 15392 | 88 | — | 0230-area.js |
| fmtK | 15481 | 5 | — | 0230-area.js |
| revState | 15487 | 4 | — | 0230-area.js |
| revUndoable | 15491 | 12 | — | 0230-area.js |
| revRestore | 15503 | 7 | — | 0230-area.js |
| revOpen | 15511 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15530 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15531 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15533 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15538 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15550 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15553 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15567 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15601 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15608 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15616 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15636 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15646 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15650 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15705 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15707 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15845 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15872 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15952 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16096 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16128 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16141 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16157 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16158 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16160 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16172 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16185 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16192 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16196 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16207 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16413 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16430 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16596 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16614 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16617 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16641 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16661 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16668 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16693 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16706 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16772 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16886 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16921 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16934 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16964 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16986 | 1 | — | 0260-volume.js |
| shapeTo3d | 16988 | 7 | — | 0260-volume.js |
| buildVolume3d | 16995 | 143 | — | 0260-volume.js |
| volumeAuto | 17140 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17152 | 6 | — | 0260-volume.js |
| drawSphere | 17160 | 25 | — | 0260-volume.js |
| clearVolume | 17186 | 8 | — | 0260-volume.js |
| setVolumeShade | 17196 | 15 | — | 0260-volume.js |
| solidNow | 17219 | 7 | — | 0260-volume.js |
| showSolidValues | 17226 | 17 | — | 0260-volume.js |
| solidRefresh | 17244 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17249 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17256 | 30 | — | 0260-volume.js |
| volumeSetup | 17287 | 10 | — | 0260-volume.js |
| realRegion | 17307 | 10 | — | 0260-volume.js |
| findRealRegion | 17317 | 58 | — | 0260-volume.js |
| signChanges | 17376 | 9 | — | 0260-volume.js |
| polar | 17385 | 1 | — | 0260-volume.js |
| regionExpr | 17388 | 6 | — | 0260-volume.js |
| regionNumeric | 17396 | 10 | — | 0260-volume.js |
| regionDigits | 17407 | 1 | — | 0260-volume.js |
| regionExact | 17413 | 1 | — | 0260-volume.js |
| regionIntegral | 17416 | 9 | — | 0260-volume.js |
| aboutValue | 17426 | 1 | — | 0260-volume.js |
| computeVolume | 17429 | 32 | — | 0260-volume.js |
| encOffer | 17464 | 9 | — | 0260-volume.js |
| computeSurface | 17475 | 64 | — | 0260-volume.js |
| encD | 17562 | 1 | — | 0260-volume.js |
| encGrid | 17564 | 5 | — | 0260-volume.js |
| encParts | 17570 | 22 | — | 0260-volume.js |
| encEdge | 17594 | 14 | — | 0260-volume.js |
| nearSimples | 17609 | 12 | — | 0260-volume.js |
| nearSimple | 17621 | 1 | — | 0260-volume.js |
| shiftSq | 17623 | 1 | — | 0260-volume.js |
| encValues | 17625 | 1 | — | 0260-volume.js |
| encRound | 17627 | 39 | — | 0260-volume.js |
| encRect | 17668 | 33 | — | 0260-volume.js |
| encSum | 17703 | 28 | — | 0260-volume.js |
| encNumeric | 17733 | 6 | — | 0260-volume.js |
| encText | 17740 | 12 | — | 0260-volume.js |
| encExpr | 17754 | 13 | — | 0260-volume.js |
| encIntegral | 17769 | 20 | — | 0260-volume.js |
| encRegion | 17792 | 34 | — | 0260-volume.js |
| computeEnclosed | 17827 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17917 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17918 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17931 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17943 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17964 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17966 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18065 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18137 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18154 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18154 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18156 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18163 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18178 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18186 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18192 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18226 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18236 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18248 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18332 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18338 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18347 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18420 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18422 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18431 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18456 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18487 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18553 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18573 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18586 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18597 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18598 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18604 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18654 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18655 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18661 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18685 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18694 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18725 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18732 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18735 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18742 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18760 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18764 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18787 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18794 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18799 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18800 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18983 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18996 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19046 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19054 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19070 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19104 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19122 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19123 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19130 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19136 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19148 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19153 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19168 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19187 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19208 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19258 | 10 | — | 0290-3d-plot-1.js |
| labText | 19269 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19272 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19273 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19284 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19299 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19304 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19323 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19338 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19367 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19369 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19371 | 1 | — | 0290-3d-plot-1.js |
| digits | 19373 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19383 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19387 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19394 | 29 | — | 0290-3d-plot-1.js |
| digText | 19424 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19433 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19435 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19437 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19441 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19453 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19533 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19542 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19558 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19565 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19734 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19761 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19790 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19811 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19823 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19836 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19849 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19909 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19912 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19941 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20019 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20050 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20092 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20138 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20145 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20151 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20160 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20165 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20171 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20172 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20173 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20177 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20178 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20179 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20187 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20239 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20263 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20320 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20350 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20381 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20405 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20412 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20467 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20474 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20685 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20704 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20747 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20750 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20751 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20753 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20757 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20763 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20878 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20927 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20947 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21082 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21095 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21152 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21273 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21438 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21481 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21681 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21702 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21704 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21715 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21734 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21765 | 1 | — | 0310-3d-plot-3.js |
| pp | 21767 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21770 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21777 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21787 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21794 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21832 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21872 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21880 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21887 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21917 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21919 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21926 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21943 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21957 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22032 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22147 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22217 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22246 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22299 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22324 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22383 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22395 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22647 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22651 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23434 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23447 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23468 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23499 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23719 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23720 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23722 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23731 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23732 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23734 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23737 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23738 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23744 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23755 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23756 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23769 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23802 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23816 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23836 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23859 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23883 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23904 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23919 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23939 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23964 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23974 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23997 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24010 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24036 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24565 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24571 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24573 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24592 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24650 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24654 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24660 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24668 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24680 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24882 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24885 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24888 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24889 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24890 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24916 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24923 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24935 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24944 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24964 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24987 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24993 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24997 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25016 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25054 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25098 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25132 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25134 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25135 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25141 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25143 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25155 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25168 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25180 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25191 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25210 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25223 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25245 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25252 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25264 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25269 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25314 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25342 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25357 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25394 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25462 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25675 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25700 | 14 | — | 0380-user-definitions.js |
| noteNames | 25715 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25731 | 26 | — | 0380-user-definitions.js |
| renameDef | 25761 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25770 | 1 | — | 0380-user-definitions.js |
| openDefs | 25771 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25918 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25926 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25945 | 9 | — | 0390-exchange-rates.js |
| openRates | 25954 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25988 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25998 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25999 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26008 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26019 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26029 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26073 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26094 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26106 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26119 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26132 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26133 | 28 | — | 0400-history-search-selection.js |
| selKey | 26166 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26167 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26191 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26216 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26224 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26252 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26260 | 12 | — | 0400-history-search-selection.js |
| selMore | 26272 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26345 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26350 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26362 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26363 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26379 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26388 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26413 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26438 | 12 | — | 0410-memory-keys.js |
| showMemory | 26450 | 6 | — | 0410-memory-keys.js |
| memOp | 26462 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26479 | 3 | — | 0410-memory-keys.js |
| memAdd | 26482 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26532 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26549 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26559 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26565 | 5 | — | 0420-what-is-new.js |
| closeNews | 26572 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26573 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26618 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26641 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26642 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26645 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26656 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26658 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26687 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26697 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26702 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26711 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26761 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26763 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26779 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26788 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26797 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26815 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26837 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26855 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26864 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26881 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26884 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26890 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26899 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26909 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26920 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26944 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26965 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26966 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26980 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26986 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26992 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27007 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27111 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27118 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27146 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27152 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27161 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27168 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27177 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27182 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27187 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27188 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27189 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27198 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27203 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27214 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27221 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27245 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27248 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27265 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27296 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27303 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27306 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27309 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27313 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27324 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27343 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27561 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27579 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27581 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27589 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27592 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27601 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27608 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27615 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27643 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27644 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27648 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27660 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27674 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27736 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27769 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27858 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27871 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27904 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27967 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27969 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28005 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28012 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28014 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28015 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28017 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28017 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28018 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28020 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28022 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28023 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28026 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28030 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28030 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28032 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28033 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28034 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28036 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28038 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28051 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28057 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28060 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28061 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28065 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28126 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28136 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28146 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28249 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28324 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28374 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28447 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28487 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28492 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28498 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28556 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28563 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28565 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28585 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28586 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28587 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28589 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28592 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28593 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28639 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28654 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28658 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28664 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28670 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28716 | 1 | — | 0450-conversion.js |
| fuelFrom | 28717 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28720 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28739 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28741 | 5 | — | 0460-statistics-1.js |
| statNum | 28747 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28762 | 5 | — | 0460-statistics-1.js |
| statVal | 28771 | 4 | — | 0460-statistics-1.js |
| statPlain | 28783 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28794 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28806 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28818 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28831 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28838 | 4 | — | 0460-statistics-1.js |
| statMedian | 28848 | 1 | — | 0460-statistics-1.js |
| statSum | 28852 | 5 | — | 0460-statistics-1.js |
| statOne | 28858 | 17 | — | 0460-statistics-1.js |
| allSame | 28878 | 1 | — | 0460-statistics-1.js |
| statLine | 28881 | 17 | — | 0460-statistics-1.js |
| statR2 | 28900 | 10 | — | 0460-statistics-1.js |
| statModels | 28911 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29030 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29040 | 14 | — | 0460-statistics-1.js |
| slipKey | 29082 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29084 | 155 | — | 0460-statistics-1.js |
| importDecode | 29254 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29271 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29292 | 7 | — | 0460-statistics-1.js |
| importParse | 29300 | 33 | — | 0460-statistics-1.js |
| importFailText | 29333 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29344 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29359 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29434 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29458 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29464 | 2 | — | 0460-statistics-1.js |
| noteWord | 29468 | 1 | — | 0460-statistics-1.js |
| noteUses | 29470 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29484 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30160 | 9 | — | 0460-statistics-1.js |
| DISTS | 30170 | 7 | — | 0460-statistics-1.js |
| distCheck | 30179 | 7 | — | 0460-statistics-1.js |
| distPdf | 30187 | 14 | — | 0460-statistics-1.js |
| distMoments | 30222 | 7 | — | 0470-statistics-2.js |
| distRange | 30229 | 8 | — | 0470-statistics-2.js |
| distExpr | 30243 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30260 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30303 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30331 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30347 | 8 | — | 0470-statistics-2.js |
| tickNum | 30355 | 1 | — | 0470-statistics-2.js |
| binStep | 30359 | 10 | — | 0470-statistics-2.js |
| statPoly | 30370 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30391 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30393 | 1 | — | 0470-statistics-2.js |
| statsNow | 30399 | 1 | — | 0470-statistics-2.js |
| statsWith | 30406 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30418 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30441 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30455 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31192 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31557 | 1 | — | 0480-tools-1.js |
| toolMatches | 31558 | 6 | — | 0480-tools-1.js |
| toolTexts | 31569 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31582 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31591 | 4 | — | 0480-tools-1.js |
| toolMoment | 31600 | 1 | — | 0480-tools-1.js |
| toolCopy | 31601 | 1 | — | 0480-tools-1.js |
| toolKeep | 31602 | 1 | — | 0480-tools-1.js |
| toolMemo | 31604 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31605 | 1 | — | 0480-tools-1.js |
| itApi | 31606 | 8 | — | 0480-tools-1.js |
| loadCAD | 31615 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31621 | 4 | — | 0480-tools-1.js |
| cadApi | 31625 | 12 | — | 0480-tools-1.js |
| openCAD | 31637 | 4 | — | 0480-tools-1.js |
| pickCad | 31643 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31668 | 8 | — | 0480-tools-1.js |
| cadArrived | 31676 | 26 | — | 0480-tools-1.js |
| loadAR | 31703 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31706 | 4 | — | 0480-tools-1.js |
| arApi | 31712 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31719 | 3 | — | 0480-tools-1.js |
| loadTech | 31725 | 4 | — | 0480-tools-1.js |
| jsonOf | 31729 | 1 | — | 0480-tools-1.js |
| techApi | 31730 | 23 | — | 0480-tools-1.js |
| openTech | 31753 | 3 | — | 0480-tools-1.js |
| addToolLine | 31758 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31772 | 1 | — | 0480-tools-1.js |
| itKindOf | 31777 | 15 | — | 0480-tools-1.js |
| itWork | 31792 | 4 | — | 0480-tools-1.js |
| itPreview | 31797 | 8 | — | 0480-tools-1.js |
| itCommit | 31806 | 8 | — | 0480-tools-1.js |
| updateItBand | 31817 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31833 | 3 | — | 0480-tools-1.js |
| useTool | 31836 | 11 | — | 0480-tools-1.js |
| toolRow | 31847 | 5 | — | 0480-tools-1.js |
| openTools | 31852 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31918 | 2 | — | 0480-tools-1.js |
| PV | 31921 | 23 | — | 0480-tools-1.js |
| PHYS | 31946 | 144 | — | 0480-tools-1.js |
| sigDigits | 32091 | 8 | — | 0480-tools-1.js |
| sigRound | 32101 | 13 | — | 0480-tools-1.js |
| unitShow | 32115 | 1 | — | 0480-tools-1.js |
| supNum | 32116 | 1 | — | 0480-tools-1.js |
| unitDim | 32119 | 8 | — | 0480-tools-1.js |
| physValue | 32129 | 11 | — | 0480-tools-1.js |
| physParse | 32141 | 6 | — | 0480-tools-1.js |
| physSolve | 32148 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32188 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32389 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32390 | 1 | — | 0480-tools-1.js |
| prRng | 32393 | 5 | — | 0480-tools-1.js |
| prGcd | 32398 | 1 | — | 0480-tools-1.js |
| prQ | 32399 | 1 | — | 0480-tools-1.js |
| prQtext | 32400 | 1 | — | 0480-tools-1.js |
| prPoly | 32403 | 9 | — | 0480-tools-1.js |
| prMake | 32413 | 75 | — | 0480-tools-1.js |
| prSteps | 32489 | 1 | — | 0480-tools-1.js |
| prAsk | 32490 | 6 | — | 0480-tools-1.js |
| prAnswer | 32497 | 8 | — | 0480-tools-1.js |
| prParts | 32506 | 7 | — | 0480-tools-1.js |
| prJudge | 32514 | 23 | — | 0480-tools-1.js |
| prHint | 32538 | 11 | — | 0480-tools-1.js |
| prRedo | 32549 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32550 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32551 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32555 | 2 | — | 0480-tools-1.js |
| prIsIT | 32557 | 1 | — | 0480-tools-1.js |
| prSub | 32558 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32559 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32560 | 76 | — | 0480-tools-1.js |
| prAskIT | 32636 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32662 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32674 | 18 | — | 0480-tools-1.js |
| prHintIT | 32693 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32721 | 32 | — | 0480-tools-1.js |
| itGoName | 32869 | 6 | — | 0490-tools-2.js |
| itGo | 32875 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32880 | 23 | — | 0490-tools-2.js |
| openITIndex | 32903 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32917 | 13 | — | 0490-tools-2.js |
| prPrint | 32930 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32940 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33050 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33134 | 1 | — | 0490-tools-2.js |
| cardOf | 33143 | 1 | — | 0490-tools-2.js |
| levelName | 33144 | 1 | — | 0490-tools-2.js |
| openLearn | 33145 | 30 | — | 0490-tools-2.js |
| cardGraph | 33176 | 34 | — | 0490-tools-2.js |
| cardExample | 33214 | 18 | — | 0490-tools-2.js |
| cardSection | 33232 | 1 | — | 0490-tools-2.js |
| symLearned | 33249 | 1 | — | 0490-tools-2.js |
| symDictInto | 33250 | 26 | — | 0490-tools-2.js |
| symExample | 33280 | 7 | — | 0490-tools-2.js |
| symSlider | 33288 | 25 | — | 0490-tools-2.js |
| openSymCard | 33314 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33341 | 33 | — | 0490-tools-2.js |
| openCard | 33375 | 34 | — | 0490-tools-2.js |
| autoArgs | 33410 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33420 | 27 | — | 0490-tools-2.js |
| keyWhere | 33451 | 8 | — | 0490-tools-2.js |
| howShown | 33459 | 1 | — | 0490-tools-2.js |
| howGo | 33460 | 1 | — | 0490-tools-2.js |
| howRow | 33461 | 9 | — | 0490-tools-2.js |
| cardForLine | 33471 | 24 | — | 0490-tools-2.js |
| cardKeys | 33496 | 1 | — | 0490-tools-2.js |
| cardHow | 33501 | 7 | — | 0490-tools-2.js |
| lsE | 33509 | 1 | — | 0490-tools-2.js |
| lsS | 33510 | 1 | — | 0490-tools-2.js |
| lessonFill | 33521 | 10 | — | 0490-tools-2.js |
| prHow | 33532 | 1 | — | 0490-tools-2.js |
| unitSheet | 33535 | 10 | — | 0490-tools-2.js |
| newestLine | 33548 | 1 | — | 0490-tools-2.js |
| openToolId | 33549 | 1 | — | 0490-tools-2.js |
| open3dTry | 33550 | 7 | — | 0490-tools-2.js |
| needLine | 33557 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33558 | 36 | — | 0490-tools-2.js |
| openAppCard | 33594 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33613 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33618 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33626 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33638 | 8 | — | 0500-lists.js |
| openLists | 33646 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33656 | 45 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33718 | 2 | — | 0510-result-actions.js |
| copyActs | 33720 | 1 | — | 0510-result-actions.js |
| valueSheet | 33721 | 6 | — | 0510-result-actions.js |
| resultSheet | 33729 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33743 | 7 | — | 0510-result-actions.js |
| keepResult | 33755 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33922 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34127 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34164 | 10 | — | 0520-settings.js |
| fitBar | 34180 | 8 | — | 0520-settings.js |
| fitEntry | 34198 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34214 | 10 | — | 0520-settings.js |
| precisionSheet | 34225 | 14 | — | 0520-settings.js |
| cycle | 34239 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34265 | 5 | — | 0530-about.js |
| shareApp | 34271 | 6 | — | 0530-about.js |
| sendFeedback | 34279 | 9 | — | 0530-about.js |
| openAbout | 34288 | 51 | — | 0530-about.js |
| loadLicenses | 34340 | 10 | — | 0530-about.js |
| openLicenses | 34350 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34380 | 1 | — | 0540-pro.js |
| proPrompt | 34386 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34423 | 5 | — | 0540-pro.js |
| openTerms | 34431 | 1 | — | 0540-pro.js |
| cautionLine | 34437 | 4 | — | 0540-pro.js |
| joinSentences | 34442 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34447 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34459 | 1 | — | 0540-pro.js |
| PRO_LINE | 34461 | 24 | — | 0540-pro.js |
| PRO_INFO | 34486 | 32 | — | 0540-pro.js |
| proFeatures | 34522 | 7 | — | 0540-pro.js |
| proIco | 34552 | 6 | — | 0540-pro.js |
| freeFeatures | 34559 | 6 | — | 0540-pro.js |
| openPro | 34565 | 7 | — | 0540-pro.js |
| proStrip | 34576 | 18 | — | 0540-pro.js |
| fillPro | 34594 | 78 | — | 0540-pro.js |
| buyPro | 34672 | 4 | — | 0540-pro.js |
| restorePro | 34676 | 5 | — | 0540-pro.js |
| proChanged | 34682 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34698 | 30 | — | 0550-export.js |
| plainNumber | 34733 | 4 | — | 0550-export.js |
| clearHistImport | 34745 | 4 | histImport | 0550-export.js |
| importHistory | 34749 | 6 | histImport | 0550-export.js |
| csvContext | 34770 | 6 | — | 0550-export.js |
| readContext | 34776 | 13 | — | 0550-export.js |
| mapSnapshot | 34789 | 1 | — | 0550-export.js |
| fitFormOk | 34794 | 1 | — | 0550-export.js |
| histArith | 34800 | 28 | — | 0550-export.js |
| histValueOk | 34828 | 1 | — | 0550-export.js |
| histDec | 34836 | 1 | — | 0550-export.js |
| histKindCell | 34844 | 1 | — | 0550-export.js |
| histValueCell | 34851 | 1 | — | 0550-export.js |
| histSolFits | 34854 | 9 | — | 0550-export.js |
| histValueFits | 34866 | 21 | — | 0550-export.js |
| histToolFromFile | 34891 | 15 | — | 0550-export.js |
| histKeyExpr | 34907 | 1 | — | 0550-export.js |
| histFromComma | 34909 | 7 | — | 0550-export.js |
| histFromFile | 34920 | 6 | — | 0550-export.js |
| histExprFromFile | 34929 | 4 | — | 0550-export.js |
| histMinute | 34935 | 1 | — | 0550-export.js |
| histFileSame | 34948 | 23 | — | 0550-export.js |
| histAnswerKey | 34974 | 6 | — | 0550-export.js |
| histSameLine | 34983 | 2 | — | 0550-export.js |
| renumberRead | 34989 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35004 | 6 | — | 0550-export.js |
| parseHistoryFile | 35011 | 91 | — | 0550-export.js |
| histCsvKey | 35127 | 1 | — | 0550-export.js |
| readHistoryFile | 35136 | 85 | histPinned | 0550-export.js |
| historyFileText | 35225 | 1 | — | 0550-export.js |
| exportHistory | 35228 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35259 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35264 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35272 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35282 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35288 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35297 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35315 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35345 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35368 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35375 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35410 | 7 | — | 0570-back-pause.js |
| resetKeys | 35421 | 5 | — | 0570-back-pause.js |
| resetSheet | 35426 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35451 | 12 | — | 0570-back-pause.js |
| undoReady | 35465 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35469 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35471 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35474 | 7 | — | 0570-back-pause.js |
| resetAll | 35481 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35511 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35520 | 23 | — | 0570-back-pause.js |
| defsOf | 35543 | 1 | — | 0570-back-pause.js |
| namesGone | 35545 | 10 | — | 0570-back-pause.js |
| putBackLater | 35558 | 7 | — | 0570-back-pause.js |
| lostSheet | 35567 | 10 | — | 0570-back-pause.js |
| resetUndo | 35577 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35638 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35647 | 4 | — | 0570-back-pause.js |
| plainObj | 35651 | 1 | — | 0570-back-pause.js |
| keptInner | 35653 | 1 | — | 0570-back-pause.js |
| nameOk | 35655 | 1 | — | 0570-back-pause.js |
| textOk | 35656 | 1 | — | 0570-back-pause.js |
| defVarOk | 35657 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35658 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35661 | 2 | — | 0570-back-pause.js |
| backupValue | 35664 | 56 | — | 0570-back-pause.js |
| backupCheck | 35723 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35772 | 4 | — | 0570-back-pause.js |
| utf8Size | 35797 | 10 | — | 0570-back-pause.js |
| megabytes | 35807 | 1 | — | 0570-back-pause.js |
| groupedInt | 35808 | 1 | — | 0570-back-pause.js |
| backupOver | 35810 | 35 | — | 0570-back-pause.js |
| backupData | 35846 | 24 | — | 0570-back-pause.js |
| backupExport | 35870 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35907 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35921 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35939 | 13 | — | 0570-back-pause.js |
| backupArrived | 35953 | 7 | — | 0570-back-pause.js |
| backupSheet | 35961 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35991 | 1 | — | 0570-back-pause.js |
| defineEach | 35993 | 12 | — | 0570-back-pause.js |
| backupApply | 36005 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36054 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36055 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36088 | 3 | — | 0580-boot.js |
| activeSkin | 36091 | 1 | — | 0580-boot.js |
| skinFace | 36093 | 6 | — | 0580-boot.js |
| openSettingAt | 36100 | 8 | — | 0580-boot.js |
| openThemes | 36109 | 5 | — | 0580-boot.js |
| closeSkinTip | 36119 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36120 | 21 | skinTip | 0580-boot.js |
| tellBars | 36144 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36154 | 7 | — | 0580-boot.js |
| addKeyHint | 36162 | 4 | — | 0580-boot.js |
| syncKeyHints | 36166 | 6 | — | 0580-boot.js |
| fitKeyHints | 36174 | 13 | — | 0580-boot.js |
| applyTheme | 36188 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36219 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36243 | 20 | — | 0580-boot.js |
| chooseLanguage | 36266 | 5 | — | 0580-boot.js |
| langAutoLabel | 36272 | 5 | — | 0580-boot.js |
| langAutoNote | 36277 | 1 | — | 0580-boot.js |
| setLanguage | 36278 | 25 | — | 0580-boot.js |
| boot | 36327 | 28 | — | 0580-boot.js |
| startupMark | 36360 | 8 | — | 0580-boot.js |
| startEngine | 36368 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
