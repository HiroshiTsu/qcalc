# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,343、ページの関数の一番上の関数 1,589、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22601 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30381 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29416 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23976 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22345 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5129 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27275 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25397 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16164 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33843 | 202 | settings | 0520-settings.js |
| openPlot | 13287 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21431 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24615 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32114 | 193 | tools | 0480-tools-1.js |
| openWhole | 8765 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18751 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20425 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19516 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16387 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21223 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31118 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 29016 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11071 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25704 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31872 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16952 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15909 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15664 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13964 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20897 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11233 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1559 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2550 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27508 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1433 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10505 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1566 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2056 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2291 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25877 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7902 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2515 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26005 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29289 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1563 | 46 | 2 | keepLine, releaseKept |
| histSel | 1541 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1568 | 7 | 2 | liveCell, liveCellOff |
| page | 1850 | 7 | 2 | setPage, settingsChanged |
| sugData | 12144 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35971 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1541 | 4 | 2 | closeNews, showNews |
| memory | 1543 | 4 | 2 | memAdd, memOp |
| fromBand | 1569 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 506 | 3 | 2 | ansAgain, ansBack |
| committing | 5106 | 3 | 2 | commit, commitWork |
| stopping | 5106 | 3 | 2 | commit, commitWork |
| skinTip | 36036 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1541 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1568 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1639 | 2 | 2 | autoFold, foldKeys |
| refitT | 666 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 747 | 1 | 2 | openSettings, saveSettings |
| livePending | 1567 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5106 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11604 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12144 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34660 | 1 | 2 | clearHistImport, importHistory |
| S | 715 | 79 | 1 | openSettings |
| NF | 786 | 45 | 1 | applyNumFmt |
| commaMode | 786 | 36 | 1 | applyNumFmt |
| engineReady | 3118 | 11 | 1 | startEngine |
| ansNos | 1450 | 8 | 1 | setAnsNos |
| PRO | 1009 | 6 | 1 | proChanged |
| keysFolded | 2100 | 6 | 1 | foldKeys |
| dualKeys | 2056 | 5 | 1 | applyDualKeys |
| histTouching | 1582 | 4 | 1 | histTouchEnd |
| rpnKeys | 2009 | 4 | 1 | buildKeypad |
| digitsSeen | 26720 | 4 | 1 | digitsMark |
| histReveal | 1572 | 3 | 1 | revealHistLine |
| pinch | 1699 | 3 | 1 | bindPinch |
| engineName | 34173 | 3 | 1 | startEngine |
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
| rowValue | 7386 | 7 | — | 0120-giac-3.js |
| insertText | 7396 | 7 | — | 0120-giac-3.js |
| wrapValue | 7403 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7417 | 7 | — | 0120-giac-3.js |
| roundHowText | 7425 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7431 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7456 | 4 | — | 0120-giac-3.js |
| halfUlp | 7461 | 5 | — | 0120-giac-3.js |
| keptValue | 7473 | 7 | — | 0120-giac-3.js |
| applyUnc | 7482 | 10 | — | 0120-giac-3.js |
| settlePM | 7496 | 1 | — | 0120-giac-3.js |
| settleUnc | 7501 | 21 | — | 0120-giac-3.js |
| pmRight | 7540 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7541 | 1 | — | 0120-giac-3.js |
| lossKind | 7542 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7557 | 1 | — | 0120-giac-3.js |
| lossFound | 7560 | 17 | — | 0120-giac-3.js |
| settleLoss | 7579 | 31 | — | 0120-giac-3.js |
| lossPreview | 7612 | 6 | — | 0120-giac-3.js |
| decParts | 7620 | 6 | — | 0120-giac-3.js |
| sigDigits | 7627 | 1 | — | 0120-giac-3.js |
| roundSig | 7629 | 12 | — | 0120-giac-3.js |
| decAgree | 7642 | 7 | — | 0120-giac-3.js |
| curPrecision | 7650 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7654 | 1 | — | 0120-giac-3.js |
| ansBack | 7670 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7689 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7692 | 1 | — | 0120-giac-3.js |
| bigTried | 7693 | 1 | — | 0120-giac-3.js |
| hpGet | 7694 | 1 | — | 0120-giac-3.js |
| selUnc | 7698 | 5 | — | 0120-giac-3.js |
| lineUsable | 7704 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7706 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7710 | 5 | — | 0120-giac-3.js |
| refApprox | 7716 | 10 | — | 0120-giac-3.js |
| refineRefs | 7730 | 30 | — | 0120-giac-3.js |
| lineAgain | 7765 | 1 | — | 0120-giac-3.js |
| bigExact | 7766 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7808 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7820 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7826 | 4 | — | 0120-giac-3.js |
| insertResult | 7831 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7869 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7878 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7880 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7886 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7887 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7895 | 1 | — | 0120-giac-3.js |
| renderHistory | 7903 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7942 | 4 | — | 0120-giac-3.js |
| drawOlder | 7946 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7961 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7965 | 12 | — | 0120-giac-3.js |
| historyItem | 7978 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8041 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8067 | 16 | — | 0120-giac-3.js |
| oneItems | 8089 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8090 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8091 | 11 | — | 0120-giac-3.js |
| oneLines | 8102 | 14 | — | 0120-giac-3.js |
| edgeFade | 8118 | 6 | — | 0120-giac-3.js |
| fadeSel | 8128 | 1 | — | 0120-giac-3.js |
| fadesIn | 8129 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8142 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8151 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8177 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8228 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8229 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8237 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8271 | 92 | — | 0120-giac-3.js |
| functionOfX | 8366 | 8 | — | 0120-giac-3.js |
| outerParens | 8375 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8394 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8453 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8463 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8473 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8486 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8490 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8502 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8514 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8517 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8537 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8543 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8544 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8551 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8580 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8581 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8585 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8605 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8718 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8765 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8954 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9019 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9051 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9071 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10183 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10195 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10218 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10221 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10225 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10242 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10246 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10247 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10259 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10270 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10332 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10371 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10489 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10531 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10538 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10539 | 8 | — | 0150-a-line-of-the.js |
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
| usesName | 10788 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10790 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10793 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10800 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10812 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10813 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10815 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10824 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10827 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10838 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10839 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10856 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10872 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10887 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10901 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10902 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10904 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10951 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10969 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10977 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10998 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10999 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11010 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11023 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11057 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11071 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11225 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11234 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11252 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11261 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11282 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11288 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11309 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11315 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11325 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11340 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11372 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11377 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11416 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11445 | 17 | — | 0150-a-line-of-the.js |
| panel | 11464 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11509 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11576 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11584 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11605 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11610 | 14 | — | 0160-examples.js |
| runStarter | 11624 | 6 | nextOpts | 0160-examples.js |
| useExample | 11774 | 5 | — | 0160-examples.js |
| openExamples | 11779 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11813 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11848 | 7 | — | 0170-catalogs.js |
| catName | 11892 | 1 | — | 0170-catalogs.js |
| openCatalog | 12011 | 73 | — | 0170-catalogs.js |
| catalogRow | 12084 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12117 | 11 | — | 0170-catalogs.js |
| useItem | 12128 | 5 | — | 0170-catalogs.js |
| unitText | 12170 | 5 | — | 0170-catalogs.js |
| loadSugData | 12175 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12182 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12210 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12226 | 15 | — | 0170-catalogs.js |
| unitsIn | 12243 | 14 | — | 0170-catalogs.js |
| unitNote | 12257 | 1 | — | 0170-catalogs.js |
| conversionChips | 12259 | 13 | — | 0170-catalogs.js |
| nameChips | 12274 | 40 | — | 0170-catalogs.js |
| unitCategory | 12315 | 4 | — | 0170-catalogs.js |
| showSuggest | 12319 | 11 | — | 0170-catalogs.js |
| applySuggest | 12331 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12352 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12394 | 62 | — | 0170-catalogs.js |
| argContext | 12461 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12479 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12515 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12543 | 1 | — | 0180-plot.js |
| topParts | 12545 | 12 | — | 0180-plot.js |
| topEquals | 12558 | 9 | — | 0180-plot.js |
| lineItems | 12570 | 28 | — | 0180-plot.js |
| equal2dKey | 12602 | 1 | — | 0180-plot.js |
| equal2dFor | 12603 | 9 | — | 0180-plot.js |
| plotItems | 12612 | 7 | — | 0180-plot.js |
| itemDefines | 12622 | 1 | — | 0180-plot.js |
| boxKind | 12636 | 1 | — | 0180-plot.js |
| tRange | 12638 | 1 | — | 0180-plot.js |
| sampleCurve | 12640 | 27 | — | 0180-plot.js |
| marchCells | 12669 | 48 | — | 0180-plot.js |
| gridAxis | 12717 | 1 | — | 0180-plot.js |
| computeImplicit | 12719 | 50 | — | 0180-plot.js |
| implicitWindow | 12770 | 8 | — | 0180-plot.js |
| shownExpr | 12781 | 1 | — | 0180-plot.js |
| setItems | 12782 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12822 | 1 | — | 0190-sliders.js |
| sliderLetters | 12824 | 13 | — | 0190-sliders.js |
| withSliders | 12838 | 4 | — | 0190-sliders.js |
| sliderOf | 12845 | 9 | — | 0190-sliders.js |
| sliderSet | 12854 | 5 | — | 0190-sliders.js |
| sliderNum | 12860 | 5 | — | 0190-sliders.js |
| sliderValues | 12865 | 5 | — | 0190-sliders.js |
| sliderShown | 12870 | 1 | — | 0190-sliders.js |
| sliderBox | 12873 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12999 | 22 | — | 0190-sliders.js |
| sliderGif | 13023 | 39 | — | 0190-sliders.js |
| frameWithBand | 13063 | 12 | — | 0190-sliders.js |
| closedCurve | 13077 | 6 | — | 0190-sliders.js |
| selfCrossings | 13089 | 35 | — | 0190-sliders.js |
| crossesItself | 13124 | 38 | — | 0190-sliders.js |
| overlapShare | 13165 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13201 | 1 | — | 0190-sliders.js |
| curveValue | 13202 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13216 | 23 | — | 0190-sliders.js |
| computeCurves | 13239 | 9 | — | 0190-sliders.js |
| curvesBox | 13249 | 8 | — | 0190-sliders.js |
| drawCurves | 13257 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13277 | 10 | — | 0190-sliders.js |
| openPlot | 13287 | 197 | — | 0190-sliders.js |
| openPlotWith | 13492 | 30 | — | 0190-sliders.js |
| askEngine | 13528 | 4 | — | 0190-sliders.js |
| numValue | 13536 | 4 | — | 0190-sliders.js |
| exactText | 13541 | 4 | — | 0190-sliders.js |
| applyPending | 13546 | 45 | — | 0190-sliders.js |
| compute | 13591 | 92 | — | 0190-sliders.js |
| autoView | 13683 | 50 | — | 0190-sliders.js |
| ctlRoom | 13734 | 4 | — | 0190-sliders.js |
| withoutRoom | 13739 | 5 | — | 0190-sliders.js |
| gifRoom | 13745 | 5 | — | 0190-sliders.js |
| niceStep | 13750 | 6 | — | 0190-sliders.js |
| engineNum | 13757 | 3 | — | 0190-sliders.js |
| fmt | 13761 | 7 | — | 0190-sliders.js |
| gridValues | 13770 | 8 | — | 0190-sliders.js |
| viewOk | 13779 | 4 | — | 0190-sliders.js |
| draw | 13783 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13894 | 27 | — | 0190-sliders.js |
| shortValue | 13923 | 10 | — | 0190-sliders.js |
| zoom | 13933 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13964 | 134 | — | 0190-sliders.js |
| showPoint | 14098 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14124 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14173 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14174 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14179 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14195 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14199 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14200 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14215 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14242 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14252 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14273 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14325 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14329 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14330 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14332 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14341 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14352 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14363 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14374 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14398 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14411 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14432 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14439 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14446 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14465 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14485 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14498 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14527 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14532 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14545 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14553 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14555 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14574 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14597 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14603 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14611 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14630 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14661 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14673 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14686 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14688 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14693 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14699 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14700 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14702 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14703 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14710 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14728 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14755 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14823 | 56 | — | 0230-area.js |
| syncAreaBox | 14880 | 8 | — | 0230-area.js |
| setAreaOpen | 14890 | 11 | — | 0230-area.js |
| revToggled | 14903 | 11 | — | 0230-area.js |
| revFailed | 14922 | 6 | — | 0230-area.js |
| revLit | 14928 | 1 | — | 0230-area.js |
| revTo3d | 14929 | 25 | — | 0230-area.js |
| revHint | 14956 | 13 | — | 0230-area.js |
| revReady | 14971 | 7 | — | 0230-area.js |
| buildShapes | 14982 | 27 | — | 0230-area.js |
| buildShapes2d | 15009 | 1 | — | 0230-area.js |
| drawShape2d | 15012 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15023 | 19 | — | 0230-area.js |
| areaG | 15042 | 1 | — | 0230-area.js |
| areaTyped | 15046 | 1 | — | 0230-area.js |
| areaPairChanged | 15047 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15114 | 16 | — | 0230-area.js |
| findCrossings | 15134 | 34 | — | 0230-area.js |
| crossingsOver | 15171 | 12 | — | 0230-area.js |
| niceNumber | 15185 | 14 | — | 0230-area.js |
| short | 15199 | 1 | — | 0230-area.js |
| numberPart | 15201 | 4 | — | 0230-area.js |
| splitRoots | 15206 | 8 | — | 0230-area.js |
| computeArea | 15217 | 10 | — | 0230-area.js |
| areaKey | 15228 | 4 | — | 0230-area.js |
| showAreaMode | 15232 | 7 | — | 0230-area.js |
| setAreaMode | 15239 | 11 | — | 0230-area.js |
| revealArea | 15251 | 9 | — | 0230-area.js |
| computeAreaOnly | 15261 | 75 | — | 0230-area.js |
| seriesY | 15338 | 11 | — | 0230-area.js |
| drawArea | 15349 | 88 | — | 0230-area.js |
| fmtK | 15438 | 5 | — | 0230-area.js |
| revState | 15444 | 4 | — | 0230-area.js |
| revUndoable | 15448 | 12 | — | 0230-area.js |
| revRestore | 15460 | 7 | — | 0230-area.js |
| revOpen | 15468 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15487 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15488 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15490 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15495 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15507 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15510 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15524 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15558 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15565 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15573 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15593 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15603 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15607 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15662 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15664 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15802 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15829 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15909 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16053 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16085 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16098 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16114 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16115 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16117 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16129 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16142 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16149 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16153 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16164 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16370 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16387 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16553 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16571 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16574 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16598 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16618 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16625 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16650 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16663 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16729 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16843 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16878 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16891 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16921 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16943 | 1 | — | 0260-volume.js |
| shapeTo3d | 16945 | 7 | — | 0260-volume.js |
| buildVolume3d | 16952 | 143 | — | 0260-volume.js |
| volumeAuto | 17097 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17109 | 6 | — | 0260-volume.js |
| drawSphere | 17117 | 25 | — | 0260-volume.js |
| clearVolume | 17143 | 8 | — | 0260-volume.js |
| setVolumeShade | 17153 | 15 | — | 0260-volume.js |
| solidNow | 17176 | 7 | — | 0260-volume.js |
| showSolidValues | 17183 | 17 | — | 0260-volume.js |
| solidRefresh | 17201 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17206 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17213 | 30 | — | 0260-volume.js |
| volumeSetup | 17244 | 10 | — | 0260-volume.js |
| realRegion | 17264 | 10 | — | 0260-volume.js |
| findRealRegion | 17274 | 58 | — | 0260-volume.js |
| signChanges | 17333 | 9 | — | 0260-volume.js |
| polar | 17342 | 1 | — | 0260-volume.js |
| regionExpr | 17345 | 6 | — | 0260-volume.js |
| regionNumeric | 17353 | 10 | — | 0260-volume.js |
| regionDigits | 17364 | 1 | — | 0260-volume.js |
| regionExact | 17370 | 1 | — | 0260-volume.js |
| regionIntegral | 17373 | 9 | — | 0260-volume.js |
| aboutValue | 17383 | 1 | — | 0260-volume.js |
| computeVolume | 17386 | 32 | — | 0260-volume.js |
| encOffer | 17421 | 9 | — | 0260-volume.js |
| computeSurface | 17432 | 64 | — | 0260-volume.js |
| encD | 17519 | 1 | — | 0260-volume.js |
| encGrid | 17521 | 5 | — | 0260-volume.js |
| encParts | 17527 | 22 | — | 0260-volume.js |
| encEdge | 17551 | 14 | — | 0260-volume.js |
| nearSimples | 17566 | 12 | — | 0260-volume.js |
| nearSimple | 17578 | 1 | — | 0260-volume.js |
| shiftSq | 17580 | 1 | — | 0260-volume.js |
| encValues | 17582 | 1 | — | 0260-volume.js |
| encRound | 17584 | 39 | — | 0260-volume.js |
| encRect | 17625 | 33 | — | 0260-volume.js |
| encSum | 17660 | 28 | — | 0260-volume.js |
| encNumeric | 17690 | 6 | — | 0260-volume.js |
| encText | 17697 | 12 | — | 0260-volume.js |
| encExpr | 17711 | 13 | — | 0260-volume.js |
| encIntegral | 17726 | 20 | — | 0260-volume.js |
| encRegion | 17749 | 34 | — | 0260-volume.js |
| computeEnclosed | 17784 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17874 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17875 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17889 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17906 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17908 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18007 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18079 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18096 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18096 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18098 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18105 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18120 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18128 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18134 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18168 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18178 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18190 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18274 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18280 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18298 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18371 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18373 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18382 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18407 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18438 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18504 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18524 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18537 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18548 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18549 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18555 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18605 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18606 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18612 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18636 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18645 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18676 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18683 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18686 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18693 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18711 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18715 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18738 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18745 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18750 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18751 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18934 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18947 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18997 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19005 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19021 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19055 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19073 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19074 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19081 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19087 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19099 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19104 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19119 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19138 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19159 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19209 | 10 | — | 0290-3d-plot-1.js |
| labText | 19220 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19223 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19224 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19235 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19250 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19255 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19274 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19289 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19318 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19320 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19322 | 1 | — | 0290-3d-plot-1.js |
| digits | 19324 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19334 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19338 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19345 | 29 | — | 0290-3d-plot-1.js |
| digText | 19375 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19384 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19386 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19388 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19392 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19404 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19484 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19493 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19509 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19516 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19685 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19712 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19741 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19762 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19774 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19787 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19800 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19860 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19863 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19892 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19970 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20001 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20043 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20089 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20096 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20102 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20111 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20116 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20122 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20123 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20124 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20128 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20129 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20130 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20138 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20190 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20214 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20271 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20301 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20332 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20356 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20363 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20418 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20425 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20636 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20655 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20698 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20701 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20702 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20704 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20708 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20714 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20829 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20877 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20897 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21032 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21045 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21102 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21223 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21388 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21431 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21631 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21652 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21654 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21665 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21684 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21715 | 1 | — | 0310-3d-plot-3.js |
| pp | 21717 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21720 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21727 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21737 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21744 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21782 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21822 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21830 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21837 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21867 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21869 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21876 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21893 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21907 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21982 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22097 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22167 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22196 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22249 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22274 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22333 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22345 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22597 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22601 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23384 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23397 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23418 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23449 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23669 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23670 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23672 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23681 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23682 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23684 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23687 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23688 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23694 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23705 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23706 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23719 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23752 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23766 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23786 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23809 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23833 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23854 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23869 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23889 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23914 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23924 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23947 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23976 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24500 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24506 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24508 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24527 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24585 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24589 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24595 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24603 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24615 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24817 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24820 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24823 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24824 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24825 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24851 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24858 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24870 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24879 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24899 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24922 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24928 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24932 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24951 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24989 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25033 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25067 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25069 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25070 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25076 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25078 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25090 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25103 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25115 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25126 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25145 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25158 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25180 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25187 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25199 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25204 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25249 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25277 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25292 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25329 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25397 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25608 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25633 | 14 | — | 0380-user-definitions.js |
| noteNames | 25648 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25664 | 26 | — | 0380-user-definitions.js |
| renameDef | 25694 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25703 | 1 | — | 0380-user-definitions.js |
| openDefs | 25704 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25851 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25859 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25878 | 9 | — | 0390-exchange-rates.js |
| openRates | 25887 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25921 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25931 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25932 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25941 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25952 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25962 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26006 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26027 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26039 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26052 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26065 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26066 | 28 | — | 0400-history-search-selection.js |
| selKey | 26099 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26100 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26124 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26149 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26157 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26185 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26193 | 12 | — | 0400-history-search-selection.js |
| selMore | 26205 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26278 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26283 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26295 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26296 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26312 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26321 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26346 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26371 | 12 | — | 0410-memory-keys.js |
| showMemory | 26383 | 6 | — | 0410-memory-keys.js |
| memOp | 26395 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26412 | 3 | — | 0410-memory-keys.js |
| memAdd | 26415 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26465 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26482 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26492 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26498 | 5 | — | 0420-what-is-new.js |
| closeNews | 26505 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26506 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26551 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26574 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26575 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26578 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26589 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26591 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26620 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26630 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26635 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26644 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26694 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26696 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26712 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26721 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26730 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26748 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26770 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26788 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26797 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26814 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26817 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26823 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26832 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26842 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26853 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26876 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26897 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26898 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26912 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26918 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26924 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26939 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27043 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27050 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27078 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27084 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27093 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27100 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27109 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27114 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27119 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27120 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27121 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27130 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27135 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27146 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27153 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27177 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27180 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27197 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27228 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27235 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27238 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27241 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27245 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27256 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27275 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27493 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27511 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27513 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27521 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27524 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27533 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27540 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27547 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27575 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27576 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27580 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27592 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27606 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27668 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27701 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27790 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27803 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27836 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27899 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27901 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27937 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27944 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27946 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27947 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27949 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27949 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27950 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27952 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27954 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27955 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27958 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27962 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27962 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27964 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27965 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27966 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27968 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27970 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27983 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27989 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27992 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27993 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27997 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28058 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28068 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28078 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28181 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28256 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28306 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28379 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28419 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28424 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28430 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28488 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28495 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28497 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28517 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28518 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28519 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28521 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28524 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28525 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28571 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28586 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28590 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28596 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28602 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28648 | 1 | — | 0450-conversion.js |
| fuelFrom | 28649 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28652 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28671 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28673 | 5 | — | 0460-statistics-1.js |
| statNum | 28679 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28694 | 5 | — | 0460-statistics-1.js |
| statVal | 28703 | 4 | — | 0460-statistics-1.js |
| statPlain | 28715 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28726 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28738 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28750 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28763 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28770 | 4 | — | 0460-statistics-1.js |
| statMedian | 28780 | 1 | — | 0460-statistics-1.js |
| statSum | 28784 | 5 | — | 0460-statistics-1.js |
| statOne | 28790 | 17 | — | 0460-statistics-1.js |
| allSame | 28810 | 1 | — | 0460-statistics-1.js |
| statLine | 28813 | 17 | — | 0460-statistics-1.js |
| statR2 | 28832 | 10 | — | 0460-statistics-1.js |
| statModels | 28843 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28962 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28972 | 14 | — | 0460-statistics-1.js |
| slipKey | 29014 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29016 | 155 | — | 0460-statistics-1.js |
| importDecode | 29186 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29203 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29224 | 7 | — | 0460-statistics-1.js |
| importParse | 29232 | 33 | — | 0460-statistics-1.js |
| importFailText | 29265 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29276 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29291 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29366 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29390 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29396 | 2 | — | 0460-statistics-1.js |
| noteWord | 29400 | 1 | — | 0460-statistics-1.js |
| noteUses | 29402 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29416 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30086 | 9 | — | 0460-statistics-1.js |
| DISTS | 30096 | 7 | — | 0460-statistics-1.js |
| distCheck | 30105 | 7 | — | 0460-statistics-1.js |
| distPdf | 30113 | 14 | — | 0460-statistics-1.js |
| distMoments | 30148 | 7 | — | 0470-statistics-2.js |
| distRange | 30155 | 8 | — | 0470-statistics-2.js |
| distExpr | 30169 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30186 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30229 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30257 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30273 | 8 | — | 0470-statistics-2.js |
| tickNum | 30281 | 1 | — | 0470-statistics-2.js |
| binStep | 30285 | 10 | — | 0470-statistics-2.js |
| statPoly | 30296 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30317 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30319 | 1 | — | 0470-statistics-2.js |
| statsNow | 30325 | 1 | — | 0470-statistics-2.js |
| statsWith | 30332 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30344 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30367 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30381 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31118 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31483 | 1 | — | 0480-tools-1.js |
| toolMatches | 31484 | 6 | — | 0480-tools-1.js |
| toolTexts | 31495 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31508 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31517 | 4 | — | 0480-tools-1.js |
| toolMoment | 31526 | 1 | — | 0480-tools-1.js |
| toolCopy | 31527 | 1 | — | 0480-tools-1.js |
| toolKeep | 31528 | 1 | — | 0480-tools-1.js |
| toolMemo | 31530 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31531 | 1 | — | 0480-tools-1.js |
| itApi | 31532 | 8 | — | 0480-tools-1.js |
| loadCAD | 31541 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31547 | 4 | — | 0480-tools-1.js |
| cadApi | 31551 | 12 | — | 0480-tools-1.js |
| openCAD | 31563 | 4 | — | 0480-tools-1.js |
| pickCad | 31569 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31594 | 8 | — | 0480-tools-1.js |
| cadArrived | 31602 | 26 | — | 0480-tools-1.js |
| loadAR | 31629 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31632 | 4 | — | 0480-tools-1.js |
| arApi | 31638 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31645 | 3 | — | 0480-tools-1.js |
| loadTech | 31651 | 4 | — | 0480-tools-1.js |
| jsonOf | 31655 | 1 | — | 0480-tools-1.js |
| techApi | 31656 | 23 | — | 0480-tools-1.js |
| openTech | 31679 | 3 | — | 0480-tools-1.js |
| addToolLine | 31684 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31698 | 1 | — | 0480-tools-1.js |
| itKindOf | 31703 | 15 | — | 0480-tools-1.js |
| itWork | 31718 | 4 | — | 0480-tools-1.js |
| itPreview | 31723 | 8 | — | 0480-tools-1.js |
| itCommit | 31732 | 8 | — | 0480-tools-1.js |
| updateItBand | 31743 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31759 | 3 | — | 0480-tools-1.js |
| useTool | 31762 | 11 | — | 0480-tools-1.js |
| toolRow | 31773 | 5 | — | 0480-tools-1.js |
| openTools | 31778 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31844 | 2 | — | 0480-tools-1.js |
| PV | 31847 | 23 | — | 0480-tools-1.js |
| PHYS | 31872 | 144 | — | 0480-tools-1.js |
| sigDigits | 32017 | 8 | — | 0480-tools-1.js |
| sigRound | 32027 | 13 | — | 0480-tools-1.js |
| unitShow | 32041 | 1 | — | 0480-tools-1.js |
| supNum | 32042 | 1 | — | 0480-tools-1.js |
| unitDim | 32045 | 8 | — | 0480-tools-1.js |
| physValue | 32055 | 11 | — | 0480-tools-1.js |
| physParse | 32067 | 6 | — | 0480-tools-1.js |
| physSolve | 32074 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32114 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32315 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32316 | 1 | — | 0480-tools-1.js |
| prRng | 32319 | 5 | — | 0480-tools-1.js |
| prGcd | 32324 | 1 | — | 0480-tools-1.js |
| prQ | 32325 | 1 | — | 0480-tools-1.js |
| prQtext | 32326 | 1 | — | 0480-tools-1.js |
| prPoly | 32329 | 9 | — | 0480-tools-1.js |
| prMake | 32339 | 75 | — | 0480-tools-1.js |
| prSteps | 32415 | 1 | — | 0480-tools-1.js |
| prAsk | 32416 | 6 | — | 0480-tools-1.js |
| prAnswer | 32423 | 8 | — | 0480-tools-1.js |
| prParts | 32432 | 7 | — | 0480-tools-1.js |
| prJudge | 32440 | 23 | — | 0480-tools-1.js |
| prHint | 32464 | 11 | — | 0480-tools-1.js |
| prRedo | 32475 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32476 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32477 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32481 | 2 | — | 0480-tools-1.js |
| prIsIT | 32483 | 1 | — | 0480-tools-1.js |
| prSub | 32484 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32485 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32486 | 76 | — | 0480-tools-1.js |
| prAskIT | 32562 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32588 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32600 | 18 | — | 0480-tools-1.js |
| prHintIT | 32619 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32647 | 32 | — | 0480-tools-1.js |
| itGoName | 32795 | 6 | — | 0490-tools-2.js |
| itGo | 32801 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32806 | 23 | — | 0490-tools-2.js |
| openITIndex | 32829 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32843 | 13 | — | 0490-tools-2.js |
| prPrint | 32856 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32866 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32976 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33060 | 1 | — | 0490-tools-2.js |
| cardOf | 33069 | 1 | — | 0490-tools-2.js |
| levelName | 33070 | 1 | — | 0490-tools-2.js |
| openLearn | 33071 | 30 | — | 0490-tools-2.js |
| cardGraph | 33102 | 34 | — | 0490-tools-2.js |
| cardExample | 33139 | 18 | — | 0490-tools-2.js |
| cardSection | 33157 | 1 | — | 0490-tools-2.js |
| symLearned | 33174 | 1 | — | 0490-tools-2.js |
| symDictInto | 33175 | 26 | — | 0490-tools-2.js |
| symExample | 33203 | 5 | — | 0490-tools-2.js |
| symSlider | 33209 | 25 | — | 0490-tools-2.js |
| openSymCard | 33235 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33262 | 33 | — | 0490-tools-2.js |
| openCard | 33296 | 34 | — | 0490-tools-2.js |
| autoArgs | 33331 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33341 | 27 | — | 0490-tools-2.js |
| keyWhere | 33372 | 8 | — | 0490-tools-2.js |
| howShown | 33380 | 1 | — | 0490-tools-2.js |
| howGo | 33381 | 1 | — | 0490-tools-2.js |
| howRow | 33382 | 9 | — | 0490-tools-2.js |
| cardForLine | 33392 | 24 | — | 0490-tools-2.js |
| cardKeys | 33417 | 1 | — | 0490-tools-2.js |
| cardHow | 33422 | 7 | — | 0490-tools-2.js |
| lsE | 33430 | 1 | — | 0490-tools-2.js |
| lsS | 33431 | 1 | — | 0490-tools-2.js |
| lessonFill | 33442 | 10 | — | 0490-tools-2.js |
| prHow | 33453 | 1 | — | 0490-tools-2.js |
| unitSheet | 33456 | 10 | — | 0490-tools-2.js |
| newestLine | 33469 | 1 | — | 0490-tools-2.js |
| openToolId | 33470 | 1 | — | 0490-tools-2.js |
| open3dTry | 33471 | 7 | — | 0490-tools-2.js |
| needLine | 33478 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33479 | 36 | — | 0490-tools-2.js |
| openAppCard | 33515 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33534 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33539 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33547 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33559 | 8 | — | 0500-lists.js |
| openLists | 33567 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33577 | 45 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33639 | 2 | — | 0510-result-actions.js |
| copyActs | 33641 | 1 | — | 0510-result-actions.js |
| valueSheet | 33642 | 6 | — | 0510-result-actions.js |
| resultSheet | 33650 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33664 | 7 | — | 0510-result-actions.js |
| keepResult | 33676 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33843 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34045 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34082 | 10 | — | 0520-settings.js |
| fitBar | 34098 | 8 | — | 0520-settings.js |
| fitEntry | 34116 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34132 | 10 | — | 0520-settings.js |
| precisionSheet | 34143 | 14 | — | 0520-settings.js |
| cycle | 34157 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34183 | 5 | — | 0530-about.js |
| shareApp | 34189 | 6 | — | 0530-about.js |
| sendFeedback | 34197 | 9 | — | 0530-about.js |
| openAbout | 34206 | 51 | — | 0530-about.js |
| loadLicenses | 34258 | 10 | — | 0530-about.js |
| openLicenses | 34268 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34298 | 1 | — | 0540-pro.js |
| proPrompt | 34304 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34341 | 5 | — | 0540-pro.js |
| openTerms | 34349 | 1 | — | 0540-pro.js |
| cautionLine | 34355 | 4 | — | 0540-pro.js |
| joinSentences | 34360 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34365 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34377 | 1 | — | 0540-pro.js |
| PRO_LINE | 34379 | 24 | — | 0540-pro.js |
| PRO_INFO | 34404 | 32 | — | 0540-pro.js |
| proFeatures | 34440 | 7 | — | 0540-pro.js |
| proIco | 34470 | 6 | — | 0540-pro.js |
| freeFeatures | 34477 | 6 | — | 0540-pro.js |
| openPro | 34483 | 7 | — | 0540-pro.js |
| proStrip | 34494 | 18 | — | 0540-pro.js |
| fillPro | 34512 | 78 | — | 0540-pro.js |
| buyPro | 34590 | 4 | — | 0540-pro.js |
| restorePro | 34594 | 5 | — | 0540-pro.js |
| proChanged | 34600 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34616 | 30 | — | 0550-export.js |
| plainNumber | 34651 | 4 | — | 0550-export.js |
| clearHistImport | 34663 | 4 | histImport | 0550-export.js |
| importHistory | 34667 | 6 | histImport | 0550-export.js |
| csvContext | 34688 | 6 | — | 0550-export.js |
| readContext | 34694 | 13 | — | 0550-export.js |
| mapSnapshot | 34707 | 1 | — | 0550-export.js |
| fitFormOk | 34712 | 1 | — | 0550-export.js |
| histArith | 34718 | 28 | — | 0550-export.js |
| histValueOk | 34746 | 1 | — | 0550-export.js |
| histDec | 34754 | 1 | — | 0550-export.js |
| histKindCell | 34762 | 1 | — | 0550-export.js |
| histValueCell | 34769 | 1 | — | 0550-export.js |
| histSolFits | 34772 | 9 | — | 0550-export.js |
| histValueFits | 34784 | 21 | — | 0550-export.js |
| histToolFromFile | 34809 | 15 | — | 0550-export.js |
| histKeyExpr | 34825 | 1 | — | 0550-export.js |
| histFromComma | 34827 | 7 | — | 0550-export.js |
| histFromFile | 34838 | 6 | — | 0550-export.js |
| histExprFromFile | 34847 | 4 | — | 0550-export.js |
| histMinute | 34853 | 1 | — | 0550-export.js |
| histFileSame | 34866 | 23 | — | 0550-export.js |
| histAnswerKey | 34892 | 6 | — | 0550-export.js |
| histSameLine | 34901 | 2 | — | 0550-export.js |
| renumberRead | 34907 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34922 | 6 | — | 0550-export.js |
| parseHistoryFile | 34929 | 91 | — | 0550-export.js |
| histCsvKey | 35045 | 1 | — | 0550-export.js |
| readHistoryFile | 35054 | 85 | histPinned | 0550-export.js |
| historyFileText | 35143 | 1 | — | 0550-export.js |
| exportHistory | 35146 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35177 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35182 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35190 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35200 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35206 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35215 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35233 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35263 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35286 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35293 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35328 | 7 | — | 0570-back-pause.js |
| resetKeys | 35339 | 5 | — | 0570-back-pause.js |
| resetSheet | 35344 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35369 | 12 | — | 0570-back-pause.js |
| undoReady | 35383 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35387 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35389 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35392 | 7 | — | 0570-back-pause.js |
| resetAll | 35399 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35429 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35438 | 23 | — | 0570-back-pause.js |
| defsOf | 35461 | 1 | — | 0570-back-pause.js |
| namesGone | 35463 | 10 | — | 0570-back-pause.js |
| putBackLater | 35476 | 7 | — | 0570-back-pause.js |
| lostSheet | 35485 | 10 | — | 0570-back-pause.js |
| resetUndo | 35495 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35556 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35565 | 4 | — | 0570-back-pause.js |
| plainObj | 35569 | 1 | — | 0570-back-pause.js |
| keptInner | 35571 | 1 | — | 0570-back-pause.js |
| nameOk | 35573 | 1 | — | 0570-back-pause.js |
| textOk | 35574 | 1 | — | 0570-back-pause.js |
| defVarOk | 35575 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35576 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35579 | 2 | — | 0570-back-pause.js |
| backupValue | 35582 | 56 | — | 0570-back-pause.js |
| backupCheck | 35641 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35690 | 4 | — | 0570-back-pause.js |
| utf8Size | 35715 | 10 | — | 0570-back-pause.js |
| megabytes | 35725 | 1 | — | 0570-back-pause.js |
| groupedInt | 35726 | 1 | — | 0570-back-pause.js |
| backupOver | 35728 | 35 | — | 0570-back-pause.js |
| backupData | 35764 | 24 | — | 0570-back-pause.js |
| backupExport | 35788 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35825 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35839 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35857 | 13 | — | 0570-back-pause.js |
| backupArrived | 35871 | 7 | — | 0570-back-pause.js |
| backupSheet | 35879 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35909 | 1 | — | 0570-back-pause.js |
| defineEach | 35911 | 12 | — | 0570-back-pause.js |
| backupApply | 35923 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35972 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35973 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36006 | 3 | — | 0580-boot.js |
| activeSkin | 36009 | 1 | — | 0580-boot.js |
| skinFace | 36011 | 6 | — | 0580-boot.js |
| openSettingAt | 36018 | 8 | — | 0580-boot.js |
| openThemes | 36027 | 5 | — | 0580-boot.js |
| closeSkinTip | 36037 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36038 | 21 | skinTip | 0580-boot.js |
| tellBars | 36062 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36072 | 7 | — | 0580-boot.js |
| addKeyHint | 36080 | 4 | — | 0580-boot.js |
| syncKeyHints | 36084 | 6 | — | 0580-boot.js |
| fitKeyHints | 36092 | 13 | — | 0580-boot.js |
| applyTheme | 36106 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36137 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36161 | 20 | — | 0580-boot.js |
| chooseLanguage | 36184 | 5 | — | 0580-boot.js |
| langAutoLabel | 36190 | 5 | — | 0580-boot.js |
| langAutoNote | 36195 | 1 | — | 0580-boot.js |
| setLanguage | 36196 | 25 | — | 0580-boot.js |
| boot | 36245 | 28 | — | 0580-boot.js |
| startupMark | 36278 | 8 | — | 0580-boot.js |
| startEngine | 36286 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
