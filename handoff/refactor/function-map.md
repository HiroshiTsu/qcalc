# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,416、ページの関数の一番上の関数 1,591、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22646 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30446 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29478 | 668 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24031 | 519 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22390 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5129 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27337 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25457 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 33913 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16202 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13320 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21476 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24675 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32179 | 193 | tools | 0480-tools-1.js |
| openWhole | 8790 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18795 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20469 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19560 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16425 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21268 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31183 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 29078 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11098 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25766 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31937 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16990 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15947 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15702 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13997 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20942 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11260 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1559 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2550 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27570 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1433 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10532 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1566 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2056 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2291 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25939 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7927 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2515 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26067 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29351 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1563 | 46 | 2 | keepLine, releaseKept |
| histSel | 1541 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1568 | 7 | 2 | liveCell, liveCellOff |
| page | 1850 | 7 | 2 | setPage, settingsChanged |
| sugData | 12171 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36044 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1541 | 4 | 2 | closeNews, showNews |
| memory | 1543 | 4 | 2 | memAdd, memOp |
| fromBand | 1569 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5106 | 3 | 2 | commit, commitWork |
| stopping | 5106 | 3 | 2 | commit, commitWork |
| skinTip | 36109 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1541 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1568 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1639 | 2 | 2 | autoFold, foldKeys |
| refitT | 666 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 747 | 1 | 2 | openSettings, saveSettings |
| livePending | 1567 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5106 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11631 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12171 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34733 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26782 | 4 | 1 | digitsMark |
| histReveal | 1572 | 3 | 1 | revealHistLine |
| pinch | 1699 | 3 | 1 | bindPinch |
| engineName | 34246 | 3 | 1 | startEngine |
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
| openSteps | 10396 | 119 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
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
| setItems | 12809 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12850 | 1 | — | 0190-sliders.js |
| sliderLetters | 12852 | 13 | — | 0190-sliders.js |
| withSliders | 12866 | 4 | — | 0190-sliders.js |
| sliderOf | 12873 | 9 | — | 0190-sliders.js |
| sliderSet | 12882 | 5 | — | 0190-sliders.js |
| sliderNum | 12888 | 5 | — | 0190-sliders.js |
| sliderValues | 12893 | 5 | — | 0190-sliders.js |
| sliderShown | 12898 | 1 | — | 0190-sliders.js |
| sliderBox | 12901 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13027 | 22 | — | 0190-sliders.js |
| sliderGif | 13051 | 39 | — | 0190-sliders.js |
| frameWithBand | 13091 | 12 | — | 0190-sliders.js |
| closedCurve | 13105 | 6 | — | 0190-sliders.js |
| selfCrossings | 13117 | 35 | — | 0190-sliders.js |
| crossesItself | 13152 | 38 | — | 0190-sliders.js |
| overlapShare | 13193 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13229 | 1 | — | 0190-sliders.js |
| curveValue | 13230 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13246 | 23 | — | 0190-sliders.js |
| computeCurves | 13269 | 12 | — | 0190-sliders.js |
| curvesBox | 13282 | 8 | — | 0190-sliders.js |
| drawCurves | 13290 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13310 | 10 | — | 0190-sliders.js |
| openPlot | 13320 | 197 | — | 0190-sliders.js |
| openPlotWith | 13525 | 30 | — | 0190-sliders.js |
| askEngine | 13561 | 4 | — | 0190-sliders.js |
| numValue | 13569 | 4 | — | 0190-sliders.js |
| exactText | 13574 | 4 | — | 0190-sliders.js |
| applyPending | 13579 | 45 | — | 0190-sliders.js |
| compute | 13624 | 92 | — | 0190-sliders.js |
| autoView | 13716 | 50 | — | 0190-sliders.js |
| ctlRoom | 13767 | 4 | — | 0190-sliders.js |
| withoutRoom | 13772 | 5 | — | 0190-sliders.js |
| gifRoom | 13778 | 5 | — | 0190-sliders.js |
| niceStep | 13783 | 6 | — | 0190-sliders.js |
| engineNum | 13790 | 3 | — | 0190-sliders.js |
| fmt | 13794 | 7 | — | 0190-sliders.js |
| gridValues | 13803 | 8 | — | 0190-sliders.js |
| viewOk | 13812 | 4 | — | 0190-sliders.js |
| draw | 13816 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13927 | 27 | — | 0190-sliders.js |
| shortValue | 13956 | 10 | — | 0190-sliders.js |
| zoom | 13966 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13997 | 134 | — | 0190-sliders.js |
| showPoint | 14131 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14157 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14206 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14207 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14212 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14228 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14232 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14233 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14248 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14277 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14287 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14308 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14360 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14364 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14365 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14367 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14376 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14387 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14398 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14409 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14434 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14449 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14470 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14477 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14484 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14503 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14523 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14536 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14563 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14565 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14570 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14583 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14591 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14593 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14612 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14635 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14641 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14649 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14668 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14699 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14711 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14724 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14726 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14731 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14737 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14738 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14740 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14741 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14748 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14766 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14793 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14861 | 56 | — | 0230-area.js |
| syncAreaBox | 14918 | 8 | — | 0230-area.js |
| setAreaOpen | 14928 | 11 | — | 0230-area.js |
| revToggled | 14941 | 11 | — | 0230-area.js |
| revFailed | 14960 | 6 | — | 0230-area.js |
| revLit | 14966 | 1 | — | 0230-area.js |
| revTo3d | 14967 | 25 | — | 0230-area.js |
| revHint | 14994 | 13 | — | 0230-area.js |
| revReady | 15009 | 7 | — | 0230-area.js |
| buildShapes | 15020 | 27 | — | 0230-area.js |
| buildShapes2d | 15047 | 1 | — | 0230-area.js |
| drawShape2d | 15050 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15061 | 19 | — | 0230-area.js |
| areaG | 15080 | 1 | — | 0230-area.js |
| areaTyped | 15084 | 1 | — | 0230-area.js |
| areaPairChanged | 15085 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15152 | 16 | — | 0230-area.js |
| findCrossings | 15172 | 34 | — | 0230-area.js |
| crossingsOver | 15209 | 12 | — | 0230-area.js |
| niceNumber | 15223 | 14 | — | 0230-area.js |
| short | 15237 | 1 | — | 0230-area.js |
| numberPart | 15239 | 4 | — | 0230-area.js |
| splitRoots | 15244 | 8 | — | 0230-area.js |
| computeArea | 15255 | 10 | — | 0230-area.js |
| areaKey | 15266 | 4 | — | 0230-area.js |
| showAreaMode | 15270 | 7 | — | 0230-area.js |
| setAreaMode | 15277 | 11 | — | 0230-area.js |
| revealArea | 15289 | 9 | — | 0230-area.js |
| computeAreaOnly | 15299 | 75 | — | 0230-area.js |
| seriesY | 15376 | 11 | — | 0230-area.js |
| drawArea | 15387 | 88 | — | 0230-area.js |
| fmtK | 15476 | 5 | — | 0230-area.js |
| revState | 15482 | 4 | — | 0230-area.js |
| revUndoable | 15486 | 12 | — | 0230-area.js |
| revRestore | 15498 | 7 | — | 0230-area.js |
| revOpen | 15506 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15525 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15526 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15528 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15533 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15545 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15548 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15562 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15596 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15603 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15611 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15631 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15641 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15645 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15700 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15702 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15840 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15867 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15947 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16091 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16123 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16136 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16152 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16153 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16155 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16167 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16180 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16187 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16191 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16202 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16408 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16425 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16591 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16609 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16612 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16636 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16656 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16663 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16688 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16701 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16767 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16881 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16916 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16929 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16959 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16981 | 1 | — | 0260-volume.js |
| shapeTo3d | 16983 | 7 | — | 0260-volume.js |
| buildVolume3d | 16990 | 143 | — | 0260-volume.js |
| volumeAuto | 17135 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17147 | 6 | — | 0260-volume.js |
| drawSphere | 17155 | 25 | — | 0260-volume.js |
| clearVolume | 17181 | 8 | — | 0260-volume.js |
| setVolumeShade | 17191 | 15 | — | 0260-volume.js |
| solidNow | 17214 | 7 | — | 0260-volume.js |
| showSolidValues | 17221 | 17 | — | 0260-volume.js |
| solidRefresh | 17239 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17244 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17251 | 30 | — | 0260-volume.js |
| volumeSetup | 17282 | 10 | — | 0260-volume.js |
| realRegion | 17302 | 10 | — | 0260-volume.js |
| findRealRegion | 17312 | 58 | — | 0260-volume.js |
| signChanges | 17371 | 9 | — | 0260-volume.js |
| polar | 17380 | 1 | — | 0260-volume.js |
| regionExpr | 17383 | 6 | — | 0260-volume.js |
| regionNumeric | 17391 | 10 | — | 0260-volume.js |
| regionDigits | 17402 | 1 | — | 0260-volume.js |
| regionExact | 17408 | 1 | — | 0260-volume.js |
| regionIntegral | 17411 | 9 | — | 0260-volume.js |
| aboutValue | 17421 | 1 | — | 0260-volume.js |
| computeVolume | 17424 | 32 | — | 0260-volume.js |
| encOffer | 17459 | 9 | — | 0260-volume.js |
| computeSurface | 17470 | 64 | — | 0260-volume.js |
| encD | 17557 | 1 | — | 0260-volume.js |
| encGrid | 17559 | 5 | — | 0260-volume.js |
| encParts | 17565 | 22 | — | 0260-volume.js |
| encEdge | 17589 | 14 | — | 0260-volume.js |
| nearSimples | 17604 | 12 | — | 0260-volume.js |
| nearSimple | 17616 | 1 | — | 0260-volume.js |
| shiftSq | 17618 | 1 | — | 0260-volume.js |
| encValues | 17620 | 1 | — | 0260-volume.js |
| encRound | 17622 | 39 | — | 0260-volume.js |
| encRect | 17663 | 33 | — | 0260-volume.js |
| encSum | 17698 | 28 | — | 0260-volume.js |
| encNumeric | 17728 | 6 | — | 0260-volume.js |
| encText | 17735 | 12 | — | 0260-volume.js |
| encExpr | 17749 | 13 | — | 0260-volume.js |
| encIntegral | 17764 | 20 | — | 0260-volume.js |
| encRegion | 17787 | 34 | — | 0260-volume.js |
| computeEnclosed | 17822 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17912 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17913 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 17926 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17938 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 17959 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17961 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18060 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18132 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18149 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18149 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18151 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18158 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18173 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18181 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18187 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18221 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18231 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18243 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18327 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18333 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18342 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18415 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18417 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18426 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18451 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18482 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18548 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18568 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18581 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18592 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18593 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18599 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18649 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18650 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18656 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18680 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18689 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18720 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18727 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18730 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18737 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18755 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18759 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18782 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18789 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18794 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18795 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18978 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18991 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19041 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19049 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19065 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19099 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19117 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19118 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19125 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19131 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19143 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19148 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19163 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19182 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19203 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19253 | 10 | — | 0290-3d-plot-1.js |
| labText | 19264 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19267 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19268 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19279 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19294 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19299 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19318 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19333 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19362 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19364 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19366 | 1 | — | 0290-3d-plot-1.js |
| digits | 19368 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19378 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19382 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19389 | 29 | — | 0290-3d-plot-1.js |
| digText | 19419 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19428 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19430 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19432 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19436 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19448 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19528 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19537 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19553 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19560 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19729 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19756 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19785 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19806 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19818 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19831 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19844 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19904 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19907 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19936 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20014 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20045 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20087 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20133 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20140 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20146 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20155 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20160 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20166 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20167 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20168 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20172 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20173 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20174 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20182 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20234 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20258 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20315 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20345 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20376 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20400 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20407 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20462 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20469 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20680 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20699 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20742 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20745 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20746 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20748 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20752 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20758 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20873 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20922 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20942 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21077 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21090 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21147 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21268 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21433 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21476 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21676 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21697 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21699 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21710 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21729 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21760 | 1 | — | 0310-3d-plot-3.js |
| pp | 21762 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21765 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21772 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21782 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21789 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21827 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21867 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21875 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21882 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21912 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21914 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21921 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21938 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21952 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22027 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22142 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22212 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22241 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22294 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22319 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22378 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22390 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22642 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22646 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23429 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23442 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23463 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23494 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23714 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23715 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23717 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23726 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23727 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23729 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23732 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23733 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23739 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23750 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23751 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23764 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23797 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23811 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23831 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23854 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23878 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23899 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23914 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23934 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23959 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23969 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23992 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24005 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24031 | 519 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24560 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24566 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24568 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24587 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24645 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24649 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24655 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24663 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24675 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24877 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24880 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24883 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24884 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24885 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24911 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24918 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24930 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24939 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24959 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24982 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24988 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24992 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25011 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25049 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25093 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25127 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25129 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25130 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25136 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25138 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25150 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25163 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25175 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25186 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25205 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25218 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25240 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25247 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25259 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25264 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25309 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25337 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25352 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25389 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25457 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25670 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25695 | 14 | — | 0380-user-definitions.js |
| noteNames | 25710 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25726 | 26 | — | 0380-user-definitions.js |
| renameDef | 25756 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25765 | 1 | — | 0380-user-definitions.js |
| openDefs | 25766 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25913 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25921 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25940 | 9 | — | 0390-exchange-rates.js |
| openRates | 25949 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25983 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25993 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25994 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26003 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26014 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26024 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26068 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26089 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26101 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26114 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26127 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26128 | 28 | — | 0400-history-search-selection.js |
| selKey | 26161 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26162 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26186 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26211 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26219 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26247 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26255 | 12 | — | 0400-history-search-selection.js |
| selMore | 26267 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26340 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26345 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26357 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26358 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26374 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26383 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26408 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26433 | 12 | — | 0410-memory-keys.js |
| showMemory | 26445 | 6 | — | 0410-memory-keys.js |
| memOp | 26457 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26474 | 3 | — | 0410-memory-keys.js |
| memAdd | 26477 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26527 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26544 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26554 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26560 | 5 | — | 0420-what-is-new.js |
| closeNews | 26567 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26568 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26613 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26636 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26637 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26640 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26651 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26653 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26682 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26692 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26697 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26706 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26756 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26758 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26774 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26783 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26792 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26810 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26832 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26850 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26859 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26876 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26879 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26885 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26894 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26904 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26915 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26938 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26959 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26960 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26974 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26980 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26986 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27001 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27105 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27112 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27140 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27146 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27155 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27162 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27171 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27176 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27181 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27182 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27183 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27192 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27197 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27208 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27215 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27239 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27242 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27259 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27290 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27297 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27300 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27303 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27307 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27318 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27337 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27555 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27573 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27575 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27583 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27586 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27595 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27602 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27609 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27637 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27638 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27642 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27654 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27668 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27730 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27763 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27852 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27865 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27898 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27961 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27963 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27999 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28006 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28008 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28009 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28011 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28011 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28012 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28014 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28016 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28017 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28020 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28024 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28024 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28026 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28027 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28028 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28030 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28032 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28045 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28051 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28054 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28055 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28059 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28120 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28130 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28140 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28243 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28318 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28368 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28441 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28481 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28486 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28492 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28550 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28557 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28559 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28579 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28580 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28581 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28583 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28586 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28587 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28633 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28648 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28652 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28658 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28664 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28710 | 1 | — | 0450-conversion.js |
| fuelFrom | 28711 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28714 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28733 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28735 | 5 | — | 0460-statistics-1.js |
| statNum | 28741 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28756 | 5 | — | 0460-statistics-1.js |
| statVal | 28765 | 4 | — | 0460-statistics-1.js |
| statPlain | 28777 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28788 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28800 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28812 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28825 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28832 | 4 | — | 0460-statistics-1.js |
| statMedian | 28842 | 1 | — | 0460-statistics-1.js |
| statSum | 28846 | 5 | — | 0460-statistics-1.js |
| statOne | 28852 | 17 | — | 0460-statistics-1.js |
| allSame | 28872 | 1 | — | 0460-statistics-1.js |
| statLine | 28875 | 17 | — | 0460-statistics-1.js |
| statR2 | 28894 | 10 | — | 0460-statistics-1.js |
| statModels | 28905 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29024 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29034 | 14 | — | 0460-statistics-1.js |
| slipKey | 29076 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29078 | 155 | — | 0460-statistics-1.js |
| importDecode | 29248 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29265 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29286 | 7 | — | 0460-statistics-1.js |
| importParse | 29294 | 33 | — | 0460-statistics-1.js |
| importFailText | 29327 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29338 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29353 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29428 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29452 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29458 | 2 | — | 0460-statistics-1.js |
| noteWord | 29462 | 1 | — | 0460-statistics-1.js |
| noteUses | 29464 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29478 | 668 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30151 | 9 | — | 0460-statistics-1.js |
| DISTS | 30161 | 7 | — | 0460-statistics-1.js |
| distCheck | 30170 | 7 | — | 0460-statistics-1.js |
| distPdf | 30178 | 14 | — | 0460-statistics-1.js |
| distMoments | 30213 | 7 | — | 0470-statistics-2.js |
| distRange | 30220 | 8 | — | 0470-statistics-2.js |
| distExpr | 30234 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30251 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30294 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30322 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30338 | 8 | — | 0470-statistics-2.js |
| tickNum | 30346 | 1 | — | 0470-statistics-2.js |
| binStep | 30350 | 10 | — | 0470-statistics-2.js |
| statPoly | 30361 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30382 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30384 | 1 | — | 0470-statistics-2.js |
| statsNow | 30390 | 1 | — | 0470-statistics-2.js |
| statsWith | 30397 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30409 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30432 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30446 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31183 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31548 | 1 | — | 0480-tools-1.js |
| toolMatches | 31549 | 6 | — | 0480-tools-1.js |
| toolTexts | 31560 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31573 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31582 | 4 | — | 0480-tools-1.js |
| toolMoment | 31591 | 1 | — | 0480-tools-1.js |
| toolCopy | 31592 | 1 | — | 0480-tools-1.js |
| toolKeep | 31593 | 1 | — | 0480-tools-1.js |
| toolMemo | 31595 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31596 | 1 | — | 0480-tools-1.js |
| itApi | 31597 | 8 | — | 0480-tools-1.js |
| loadCAD | 31606 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31612 | 4 | — | 0480-tools-1.js |
| cadApi | 31616 | 12 | — | 0480-tools-1.js |
| openCAD | 31628 | 4 | — | 0480-tools-1.js |
| pickCad | 31634 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31659 | 8 | — | 0480-tools-1.js |
| cadArrived | 31667 | 26 | — | 0480-tools-1.js |
| loadAR | 31694 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31697 | 4 | — | 0480-tools-1.js |
| arApi | 31703 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31710 | 3 | — | 0480-tools-1.js |
| loadTech | 31716 | 4 | — | 0480-tools-1.js |
| jsonOf | 31720 | 1 | — | 0480-tools-1.js |
| techApi | 31721 | 23 | — | 0480-tools-1.js |
| openTech | 31744 | 3 | — | 0480-tools-1.js |
| addToolLine | 31749 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31763 | 1 | — | 0480-tools-1.js |
| itKindOf | 31768 | 15 | — | 0480-tools-1.js |
| itWork | 31783 | 4 | — | 0480-tools-1.js |
| itPreview | 31788 | 8 | — | 0480-tools-1.js |
| itCommit | 31797 | 8 | — | 0480-tools-1.js |
| updateItBand | 31808 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31824 | 3 | — | 0480-tools-1.js |
| useTool | 31827 | 11 | — | 0480-tools-1.js |
| toolRow | 31838 | 5 | — | 0480-tools-1.js |
| openTools | 31843 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31909 | 2 | — | 0480-tools-1.js |
| PV | 31912 | 23 | — | 0480-tools-1.js |
| PHYS | 31937 | 144 | — | 0480-tools-1.js |
| sigDigits | 32082 | 8 | — | 0480-tools-1.js |
| sigRound | 32092 | 13 | — | 0480-tools-1.js |
| unitShow | 32106 | 1 | — | 0480-tools-1.js |
| supNum | 32107 | 1 | — | 0480-tools-1.js |
| unitDim | 32110 | 8 | — | 0480-tools-1.js |
| physValue | 32120 | 11 | — | 0480-tools-1.js |
| physParse | 32132 | 6 | — | 0480-tools-1.js |
| physSolve | 32139 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32179 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32380 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32381 | 1 | — | 0480-tools-1.js |
| prRng | 32384 | 5 | — | 0480-tools-1.js |
| prGcd | 32389 | 1 | — | 0480-tools-1.js |
| prQ | 32390 | 1 | — | 0480-tools-1.js |
| prQtext | 32391 | 1 | — | 0480-tools-1.js |
| prPoly | 32394 | 9 | — | 0480-tools-1.js |
| prMake | 32404 | 75 | — | 0480-tools-1.js |
| prSteps | 32480 | 1 | — | 0480-tools-1.js |
| prAsk | 32481 | 6 | — | 0480-tools-1.js |
| prAnswer | 32488 | 8 | — | 0480-tools-1.js |
| prParts | 32497 | 7 | — | 0480-tools-1.js |
| prJudge | 32505 | 23 | — | 0480-tools-1.js |
| prHint | 32529 | 11 | — | 0480-tools-1.js |
| prRedo | 32540 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32541 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32542 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32546 | 2 | — | 0480-tools-1.js |
| prIsIT | 32548 | 1 | — | 0480-tools-1.js |
| prSub | 32549 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32550 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32551 | 76 | — | 0480-tools-1.js |
| prAskIT | 32627 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32653 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32665 | 18 | — | 0480-tools-1.js |
| prHintIT | 32684 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32712 | 32 | — | 0480-tools-1.js |
| itGoName | 32860 | 6 | — | 0490-tools-2.js |
| itGo | 32866 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32871 | 23 | — | 0490-tools-2.js |
| openITIndex | 32894 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32908 | 13 | — | 0490-tools-2.js |
| prPrint | 32921 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32931 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33041 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33125 | 1 | — | 0490-tools-2.js |
| cardOf | 33134 | 1 | — | 0490-tools-2.js |
| levelName | 33135 | 1 | — | 0490-tools-2.js |
| openLearn | 33136 | 30 | — | 0490-tools-2.js |
| cardGraph | 33167 | 34 | — | 0490-tools-2.js |
| cardExample | 33205 | 18 | — | 0490-tools-2.js |
| cardSection | 33223 | 1 | — | 0490-tools-2.js |
| symLearned | 33240 | 1 | — | 0490-tools-2.js |
| symDictInto | 33241 | 26 | — | 0490-tools-2.js |
| symExample | 33271 | 7 | — | 0490-tools-2.js |
| symSlider | 33279 | 25 | — | 0490-tools-2.js |
| openSymCard | 33305 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33332 | 33 | — | 0490-tools-2.js |
| openCard | 33366 | 34 | — | 0490-tools-2.js |
| autoArgs | 33401 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33411 | 27 | — | 0490-tools-2.js |
| keyWhere | 33442 | 8 | — | 0490-tools-2.js |
| howShown | 33450 | 1 | — | 0490-tools-2.js |
| howGo | 33451 | 1 | — | 0490-tools-2.js |
| howRow | 33452 | 9 | — | 0490-tools-2.js |
| cardForLine | 33462 | 24 | — | 0490-tools-2.js |
| cardKeys | 33487 | 1 | — | 0490-tools-2.js |
| cardHow | 33492 | 7 | — | 0490-tools-2.js |
| lsE | 33500 | 1 | — | 0490-tools-2.js |
| lsS | 33501 | 1 | — | 0490-tools-2.js |
| lessonFill | 33512 | 10 | — | 0490-tools-2.js |
| prHow | 33523 | 1 | — | 0490-tools-2.js |
| unitSheet | 33526 | 10 | — | 0490-tools-2.js |
| newestLine | 33539 | 1 | — | 0490-tools-2.js |
| openToolId | 33540 | 1 | — | 0490-tools-2.js |
| open3dTry | 33541 | 7 | — | 0490-tools-2.js |
| needLine | 33548 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33549 | 36 | — | 0490-tools-2.js |
| openAppCard | 33585 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33604 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33609 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33617 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33629 | 8 | — | 0500-lists.js |
| openLists | 33637 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33647 | 45 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33709 | 2 | — | 0510-result-actions.js |
| copyActs | 33711 | 1 | — | 0510-result-actions.js |
| valueSheet | 33712 | 6 | — | 0510-result-actions.js |
| resultSheet | 33720 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33734 | 7 | — | 0510-result-actions.js |
| keepResult | 33746 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33913 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34118 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34155 | 10 | — | 0520-settings.js |
| fitBar | 34171 | 8 | — | 0520-settings.js |
| fitEntry | 34189 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34205 | 10 | — | 0520-settings.js |
| precisionSheet | 34216 | 14 | — | 0520-settings.js |
| cycle | 34230 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34256 | 5 | — | 0530-about.js |
| shareApp | 34262 | 6 | — | 0530-about.js |
| sendFeedback | 34270 | 9 | — | 0530-about.js |
| openAbout | 34279 | 51 | — | 0530-about.js |
| loadLicenses | 34331 | 10 | — | 0530-about.js |
| openLicenses | 34341 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34371 | 1 | — | 0540-pro.js |
| proPrompt | 34377 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34414 | 5 | — | 0540-pro.js |
| openTerms | 34422 | 1 | — | 0540-pro.js |
| cautionLine | 34428 | 4 | — | 0540-pro.js |
| joinSentences | 34433 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34438 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34450 | 1 | — | 0540-pro.js |
| PRO_LINE | 34452 | 24 | — | 0540-pro.js |
| PRO_INFO | 34477 | 32 | — | 0540-pro.js |
| proFeatures | 34513 | 7 | — | 0540-pro.js |
| proIco | 34543 | 6 | — | 0540-pro.js |
| freeFeatures | 34550 | 6 | — | 0540-pro.js |
| openPro | 34556 | 7 | — | 0540-pro.js |
| proStrip | 34567 | 18 | — | 0540-pro.js |
| fillPro | 34585 | 78 | — | 0540-pro.js |
| buyPro | 34663 | 4 | — | 0540-pro.js |
| restorePro | 34667 | 5 | — | 0540-pro.js |
| proChanged | 34673 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34689 | 30 | — | 0550-export.js |
| plainNumber | 34724 | 4 | — | 0550-export.js |
| clearHistImport | 34736 | 4 | histImport | 0550-export.js |
| importHistory | 34740 | 6 | histImport | 0550-export.js |
| csvContext | 34761 | 6 | — | 0550-export.js |
| readContext | 34767 | 13 | — | 0550-export.js |
| mapSnapshot | 34780 | 1 | — | 0550-export.js |
| fitFormOk | 34785 | 1 | — | 0550-export.js |
| histArith | 34791 | 28 | — | 0550-export.js |
| histValueOk | 34819 | 1 | — | 0550-export.js |
| histDec | 34827 | 1 | — | 0550-export.js |
| histKindCell | 34835 | 1 | — | 0550-export.js |
| histValueCell | 34842 | 1 | — | 0550-export.js |
| histSolFits | 34845 | 9 | — | 0550-export.js |
| histValueFits | 34857 | 21 | — | 0550-export.js |
| histToolFromFile | 34882 | 15 | — | 0550-export.js |
| histKeyExpr | 34898 | 1 | — | 0550-export.js |
| histFromComma | 34900 | 7 | — | 0550-export.js |
| histFromFile | 34911 | 6 | — | 0550-export.js |
| histExprFromFile | 34920 | 4 | — | 0550-export.js |
| histMinute | 34926 | 1 | — | 0550-export.js |
| histFileSame | 34939 | 23 | — | 0550-export.js |
| histAnswerKey | 34965 | 6 | — | 0550-export.js |
| histSameLine | 34974 | 2 | — | 0550-export.js |
| renumberRead | 34980 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34995 | 6 | — | 0550-export.js |
| parseHistoryFile | 35002 | 91 | — | 0550-export.js |
| histCsvKey | 35118 | 1 | — | 0550-export.js |
| readHistoryFile | 35127 | 85 | histPinned | 0550-export.js |
| historyFileText | 35216 | 1 | — | 0550-export.js |
| exportHistory | 35219 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35250 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35255 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35263 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35273 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35279 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35288 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35306 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35336 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35359 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35366 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35401 | 7 | — | 0570-back-pause.js |
| resetKeys | 35412 | 5 | — | 0570-back-pause.js |
| resetSheet | 35417 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35442 | 12 | — | 0570-back-pause.js |
| undoReady | 35456 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35460 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35462 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35465 | 7 | — | 0570-back-pause.js |
| resetAll | 35472 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35502 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35511 | 23 | — | 0570-back-pause.js |
| defsOf | 35534 | 1 | — | 0570-back-pause.js |
| namesGone | 35536 | 10 | — | 0570-back-pause.js |
| putBackLater | 35549 | 7 | — | 0570-back-pause.js |
| lostSheet | 35558 | 10 | — | 0570-back-pause.js |
| resetUndo | 35568 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35629 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35638 | 4 | — | 0570-back-pause.js |
| plainObj | 35642 | 1 | — | 0570-back-pause.js |
| keptInner | 35644 | 1 | — | 0570-back-pause.js |
| nameOk | 35646 | 1 | — | 0570-back-pause.js |
| textOk | 35647 | 1 | — | 0570-back-pause.js |
| defVarOk | 35648 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35649 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35652 | 2 | — | 0570-back-pause.js |
| backupValue | 35655 | 56 | — | 0570-back-pause.js |
| backupCheck | 35714 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35763 | 4 | — | 0570-back-pause.js |
| utf8Size | 35788 | 10 | — | 0570-back-pause.js |
| megabytes | 35798 | 1 | — | 0570-back-pause.js |
| groupedInt | 35799 | 1 | — | 0570-back-pause.js |
| backupOver | 35801 | 35 | — | 0570-back-pause.js |
| backupData | 35837 | 24 | — | 0570-back-pause.js |
| backupExport | 35861 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35898 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35912 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35930 | 13 | — | 0570-back-pause.js |
| backupArrived | 35944 | 7 | — | 0570-back-pause.js |
| backupSheet | 35952 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35982 | 1 | — | 0570-back-pause.js |
| defineEach | 35984 | 12 | — | 0570-back-pause.js |
| backupApply | 35996 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 36045 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36046 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36079 | 3 | — | 0580-boot.js |
| activeSkin | 36082 | 1 | — | 0580-boot.js |
| skinFace | 36084 | 6 | — | 0580-boot.js |
| openSettingAt | 36091 | 8 | — | 0580-boot.js |
| openThemes | 36100 | 5 | — | 0580-boot.js |
| closeSkinTip | 36110 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36111 | 21 | skinTip | 0580-boot.js |
| tellBars | 36135 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36145 | 7 | — | 0580-boot.js |
| addKeyHint | 36153 | 4 | — | 0580-boot.js |
| syncKeyHints | 36157 | 6 | — | 0580-boot.js |
| fitKeyHints | 36165 | 13 | — | 0580-boot.js |
| applyTheme | 36179 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36210 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36234 | 20 | — | 0580-boot.js |
| chooseLanguage | 36257 | 5 | — | 0580-boot.js |
| langAutoLabel | 36263 | 5 | — | 0580-boot.js |
| langAutoNote | 36268 | 1 | — | 0580-boot.js |
| setLanguage | 36269 | 25 | — | 0580-boot.js |
| boot | 36318 | 28 | — | 0580-boot.js |
| startupMark | 36351 | 8 | — | 0580-boot.js |
| startEngine | 36359 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
