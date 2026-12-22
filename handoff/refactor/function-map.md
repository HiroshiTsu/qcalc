# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,303、ページの関数の一番上の関数 1,588、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22561 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30341 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29376 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23936 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22305 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5123 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27235 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25357 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16125 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33803 | 202 | settings | 0520-settings.js |
| openPlot | 13281 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21391 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24575 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32074 | 193 | tools | 0480-tools-1.js |
| openWhole | 8759 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18711 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20385 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19476 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16348 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21183 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31078 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28976 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11065 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25664 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31832 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16913 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15870 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15625 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13958 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20857 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11227 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1553 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2544 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27468 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1425 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10499 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1560 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2050 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2285 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25837 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7896 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2509 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25965 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29249 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1557 | 46 | 2 | keepLine, releaseKept |
| histSel | 1533 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1562 | 7 | 2 | liveCell, liveCellOff |
| page | 1844 | 7 | 2 | setPage, settingsChanged |
| sugData | 12138 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35931 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1533 | 4 | 2 | closeNews, showNews |
| memory | 1535 | 4 | 2 | memAdd, memOp |
| fromBand | 1563 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 505 | 3 | 2 | ansAgain, ansBack |
| committing | 5100 | 3 | 2 | commit, commitWork |
| stopping | 5100 | 3 | 2 | commit, commitWork |
| skinTip | 35996 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1533 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1562 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1633 | 2 | 2 | autoFold, foldKeys |
| refitT | 665 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 746 | 1 | 2 | openSettings, saveSettings |
| livePending | 1561 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5100 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11598 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12138 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34620 | 1 | 2 | clearHistImport, importHistory |
| S | 714 | 79 | 1 | openSettings |
| NF | 785 | 45 | 1 | applyNumFmt |
| commaMode | 785 | 36 | 1 | applyNumFmt |
| engineReady | 3112 | 11 | 1 | startEngine |
| ansNos | 1442 | 8 | 1 | setAnsNos |
| PRO | 1008 | 6 | 1 | proChanged |
| keysFolded | 2094 | 6 | 1 | foldKeys |
| dualKeys | 2050 | 5 | 1 | applyDualKeys |
| histTouching | 1576 | 4 | 1 | histTouchEnd |
| rpnKeys | 2003 | 4 | 1 | buildKeypad |
| digitsSeen | 26680 | 4 | 1 | digitsMark |
| histReveal | 1566 | 3 | 1 | revealHistLine |
| pinch | 1693 | 3 | 1 | bindPinch |
| engineName | 34133 | 3 | 1 | startEngine |
| toastTimer | 342 | 2 | 1 | toast |
| ansFromPage | 515 | 2 | 1 | setAnsFromPage |
| liveRes | 1561 | 2 | 1 | showPreview |
| progEl | 2222 | 2 | 1 | progBand |
| previewTimer | 3112 | 2 | 1 | exprChanged |
| busyTimer | 5100 | 2 | 1 | commitWork |
| flashTimer | 5394 | 2 | 1 | flashRecorded |
| heldTimer | 357 | 1 | 1 | heldNote |
| fitScales | 665 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 327 | 1 | — | 0020-helpers.js |
| trf | 330 | 1 | — | 0020-helpers.js |
| debounce | 335 | 1 | — | 0020-helpers.js |
| vibrate | 336 | 1 | — | 0020-helpers.js |
| own | 340 | 1 | — | 0020-helpers.js |
| toast | 345 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 358 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 363 | 4 | — | 0020-helpers.js |
| copyText | 369 | 4 | — | 0020-helpers.js |
| openUrl | 373 | 4 | — | 0020-helpers.js |
| manualLang | 387 | 1 | — | 0020-helpers.js |
| manualUrl | 388 | 1 | — | 0020-helpers.js |
| manualPdf | 389 | 1 | — | 0020-helpers.js |
| loadManual | 390 | 11 | — | 0020-helpers.js |
| openManualWeb | 402 | 4 | — | 0020-helpers.js |
| openManual | 407 | 13 | — | 0020-helpers.js |
| renderManual | 420 | 32 | — | 0020-helpers.js |
| manualGo | 452 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 521 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 643 | 1 | — | 0040-settings.js |
| clampText | 644 | 1 | — | 0040-settings.js |
| textFactor | 645 | 1 | — | 0040-settings.js |
| textScale | 646 | 1 | — | 0040-settings.js |
| histScale | 647 | 1 | — | 0040-settings.js |
| wrapMode | 655 | 1 | — | 0040-settings.js |
| wrapChars | 656 | 1 | — | 0040-settings.js |
| applyWrap | 657 | 5 | — | 0040-settings.js |
| applyTextSize | 666 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 682 | 5 | refitT | 0040-settings.js |
| setTextFactor | 689 | 8 | — | 0040-settings.js |
| saveSettings | 747 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 767 | 4 | — | 0050-number-format.js |
| localeFormat | 774 | 11 | — | 0050-number-format.js |
| groupLike | 792 | 14 | — | 0050-number-format.js |
| applyNumFmt | 807 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 829 | 13 | — | 0050-number-format.js |
| isDigit | 842 | 1 | — | 0050-number-format.js |
| ungroupDots | 848 | 4 | — | 0050-number-format.js |
| toInternal | 852 | 10 | — | 0050-number-format.js |
| toDisplay | 863 | 8 | — | 0050-number-format.js |
| mathSource | 887 | 13 | — | 0050-number-format.js |
| commaMath | 901 | 17 | — | 0050-number-format.js |
| decSign | 919 | 1 | — | 0050-number-format.js |
| digitSpaces | 931 | 21 | — | 0050-number-format.js |
| groupedRun | 955 | 11 | — | 0050-number-format.js |
| formatProblem | 967 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1009 | 8 | — | 0060-pro.js |
| proOffered | 1017 | 1 | — | 0060-pro.js |
| hasPro | 1018 | 1 | — | 0060-pro.js |
| proGate | 1089 | 6 | — | 0060-pro.js |
| maxPrecision | 1095 | 1 | — | 0060-pro.js |
| try3dLeft | 1105 | 4 | — | 0060-pro.js |
| can3d | 1109 | 1 | — | 0060-pro.js |
| may3d | 1111 | 1 | — | 0060-pro.js |
| open3dOk | 1113 | 6 | — | 0060-pro.js |
| startTry3d | 1119 | 6 | — | 0060-pro.js |
| endTry3d | 1126 | 7 | — | 0060-pro.js |
| showTry3d | 1133 | 1 | — | 0060-pro.js |
| trycadLeft | 1138 | 1 | — | 0060-pro.js |
| trycadMark | 1142 | 1 | — | 0060-pro.js |
| trycadWasOn | 1143 | 1 | — | 0060-pro.js |
| cadOk | 1144 | 12 | — | 0060-pro.js |
| endTrycad | 1156 | 6 | — | 0060-pro.js |
| left3d | 1164 | 6 | — | 0060-pro.js |
| reviewApi | 1194 | 4 | — | 0060-pro.js |
| reviewRec | 1198 | 1 | — | 0060-pro.js |
| installTime | 1206 | 6 | — | 0060-pro.js |
| reviewWhy | 1213 | 22 | — | 0060-pro.js |
| reviewMoment | 1236 | 6 | — | 0060-pro.js |
| askReview | 1242 | 6 | — | 0060-pro.js |
| reviewNote | 1248 | 1 | — | 0060-pro.js |
| noteUse | 1254 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1259 | 9 | — | 0060-pro.js |
| reviewDone | 1269 | 7 | — | 0060-pro.js |
| decimalsOnly | 1283 | 1 | — | 0060-pro.js |
| optsFor | 1284 | 4 | — | 0060-pro.js |
| addNotes | 1291 | 4 | — | 0060-pro.js |
| exactBeside | 1298 | 4 | — | 0060-pro.js |
| plainerForms | 1302 | 16 | — | 0060-pro.js |
| engineOpts | 1318 | 7 | — | 0060-pro.js |
| timeLimit | 1332 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1350 | 14 | — | 0070-history.js |
| histLineCheck | 1390 | 16 | — | 0070-history.js |
| validAnsNo | 1406 | 1 | — | 0070-history.js |
| histNoOf | 1424 | 1 | — | 0070-history.js |
| numberLines | 1427 | 6 | histNo | 0070-history.js |
| ansSkip | 1441 | 1 | — | 0070-history.js |
| setAnsNos | 1450 | 4 | ansNos | 0070-history.js |
| ansOf | 1456 | 13 | — | 0070-history.js |
| ansFollowHistory | 1471 | 12 | — | 0070-history.js |
| ansNowIndex | 1484 | 6 | — | 0070-history.js |
| toAsk | 1505 | 1 | — | 0070-history.js |
| askUses | 1506 | 16 | — | 0070-history.js |
| saveHistoryNow | 1523 | 1 | — | 0070-history.js |
| trimHistory | 1526 | 6 | — | 0070-history.js |
| clip | 1538 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1587 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1593 | 1 | — | 0080-elements-1.js |
| histUser | 1594 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1595 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1621 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1636 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1647 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1669 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1675 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1694 | 1 | — | 0080-elements-1.js |
| pinchApply | 1697 | 9 | — | 0080-elements-1.js |
| freezeLong | 1710 | 9 | — | 0080-elements-1.js |
| thawLong | 1719 | 1 | — | 0080-elements-1.js |
| bindPinch | 1720 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1830 | 1 | — | 0080-elements-1.js |
| makeKey | 1869 | 44 | — | 0080-elements-1.js |
| bindPress | 1916 | 26 | — | 0080-elements-1.js |
| openVarPop | 1945 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1959 | 1 | — | 0080-elements-1.js |
| symPage | 1963 | 23 | — | 0080-elements-1.js |
| symFields | 1987 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2004 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2052 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2075 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2076 | 12 | — | 0080-elements-1.js |
| foldKeys | 2095 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2111 | 35 | — | 0080-elements-1.js |
| setPage | 2146 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2159 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2172 | 9 | — | 0080-elements-1.js |
| progOn | 2192 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2193 | 4 | — | 0080-elements-1.js |
| progType | 2198 | 7 | — | 0080-elements-1.js |
| progInt | 2206 | 5 | — | 0080-elements-1.js |
| progParts | 2211 | 11 | — | 0080-elements-1.js |
| progBand | 2223 | 10 | progEl | 0080-elements-1.js |
| progSave | 2233 | 1 | — | 0080-elements-1.js |
| rpnClean | 2249 | 9 | — | 0080-elements-1.js |
| rpnItem | 2259 | 8 | — | 0080-elements-1.js |
| rpnLine | 2268 | 1 | — | 0080-elements-1.js |
| rpnFill | 2270 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2277 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2284 | 1 | — | 0080-elements-1.js |
| rpnSave | 2286 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2287 | 1 | — | 0080-elements-1.js |
| rpnKey | 2291 | 7 | — | 0080-elements-1.js |
| rpnArg | 2301 | 14 | — | 0080-elements-1.js |
| rpnWork | 2318 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2328 | 1 | — | 0080-elements-1.js |
| rpnTake | 2329 | 15 | — | 0080-elements-1.js |
| rpnOp | 2344 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2369 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2380 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2391 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2397 | 7 | — | 0080-elements-1.js |
| rpnShown | 2408 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2421 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2452 | 6 | — | 0080-elements-1.js |
| progRefresh | 2459 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2464 | 37 | — | 0080-elements-1.js |
| offerUndo | 2510 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2515 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2533 | 8 | — | 0080-elements-1.js |
| tgt | 2545 | 1 | — | 0080-elements-1.js |
| targetChanged | 2546 | 1 | — | 0080-elements-1.js |
| boxSelected | 2548 | 1 | — | 0080-elements-1.js |
| insert | 2549 | 32 | — | 0080-elements-1.js |
| naturalKey | 2586 | 17 | — | 0080-elements-1.js |
| naturalMove | 2605 | 11 | — | 0080-elements-1.js |
| mlOn | 2623 | 1 | — | 0080-elements-1.js |
| mlLoad | 2624 | 10 | — | 0080-elements-1.js |
| mlSetup | 2635 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2664 | 1 | — | 0080-elements-1.js |
| mlFromField | 2667 | 12 | — | 0080-elements-1.js |
| mlChanged | 2680 | 12 | — | 0080-elements-1.js |
| mlTidy | 2695 | 5 | — | 0080-elements-1.js |
| mlWords | 2701 | 5 | — | 0080-elements-1.js |
| mlTeX | 2711 | 15 | — | 0080-elements-1.js |
| mlInsert | 2727 | 11 | — | 0080-elements-1.js |
| mlAction | 2739 | 9 | — | 0080-elements-1.js |
| action | 2748 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2838 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2956 | 14 | — | 0080-elements-1.js |
| autosize | 2970 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2992 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2999 | 15 | — | 0080-elements-1.js |
| revealX | 3014 | 15 | — | 0080-elements-1.js |
| focusExpr | 3029 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3047 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3079 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3095 | 7 | — | 0090-elements-2.js |
| normalizeField | 3102 | 7 | — | 0090-elements-2.js |
| noteField | 3119 | 9 | — | 0090-elements-2.js |
| stepField | 3128 | 13 | — | 0090-elements-2.js |
| syncTyping | 3143 | 1 | — | 0090-elements-2.js |
| exprChanged | 3144 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3165 | 1 | — | 0090-elements-2.js |
| updateMathView | 3169 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3199 | 8 | — | 0090-elements-2.js |
| mathMarks | 3210 | 9 | — | 0090-elements-2.js |
| naturalSource | 3222 | 8 | — | 0090-elements-2.js |
| revealAt | 3230 | 10 | — | 0090-elements-2.js |
| revealIn | 3241 | 5 | — | 0090-elements-2.js |
| inputNotes | 3279 | 86 | — | 0090-elements-2.js |
| withNotes | 3366 | 10 | — | 0090-elements-2.js |
| previewFor | 3378 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3405 | 9 | — | 0090-elements-2.js |
| previewRefs | 3417 | 9 | — | 0090-elements-2.js |
| runPreview | 3426 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3462 | 16 | — | 0090-elements-2.js |
| shownText | 3479 | 6 | — | 0090-elements-2.js |
| displayResult | 3485 | 6 | — | 0090-elements-2.js |
| copyResultText | 3493 | 5 | — | 0090-elements-2.js |
| latexOf | 3501 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3535 | 20 | — | 0090-elements-2.js |
| ungroupText | 3557 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3563 | 4 | — | 0090-elements-2.js |
| resultText | 3567 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3578 | 40 | — | 0090-elements-2.js |
| supText | 3631 | 1 | — | 0090-elements-2.js |
| topApprox | 3633 | 13 | — | 0090-elements-2.js |
| resultLines | 3647 | 7 | — | 0090-elements-2.js |
| hasUnits | 3655 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3660 | 7 | — | 0090-elements-2.js |
| numberNodes | 3670 | 41 | — | 0090-elements-2.js |
| plainInto | 3712 | 13 | — | 0090-elements-2.js |
| groupText | 3731 | 14 | — | 0090-elements-2.js |
| mathWords | 3749 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3813 | 8 | — | 0090-elements-2.js |
| mjLoad | 3827 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3847 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3884 | 7 | — | 0090-elements-2.js |
| showResult | 3891 | 20 | — | 0090-elements-2.js |
| showReply | 3911 | 1 | — | 0090-elements-2.js |
| fitLines | 3914 | 27 | — | 0090-elements-2.js |
| mathResult | 3947 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4088 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4089 | 6 | — | 0090-elements-2.js |
| endsOpen | 4096 | 1 | — | 0090-elements-2.js |
| localMessage | 4097 | 13 | — | 0090-elements-2.js |
| sayable | 4118 | 1 | — | 0090-elements-2.js |
| POLE | 4119 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4120 | 1 | — | 0090-elements-2.js |
| typedCall | 4122 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4133 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4146 | 1 | — | 0100-giac-1.js |
| casKind | 4147 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4166 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4178 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4188 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4198 | 10 | — | 0100-giac-1.js |
| casHint | 4209 | 13 | — | 0100-giac-1.js |
| casLoad | 4225 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4229 | 9 | — | 0100-giac-1.js |
| casFailText | 4240 | 1 | — | 0100-giac-1.js |
| casPlain | 4247 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4248 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4253 | 6 | — | 0100-giac-1.js |
| casSame | 4261 | 5 | — | 0100-giac-1.js |
| casNum | 4282 | 6 | — | 0100-giac-1.js |
| casClose | 4290 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4295 | 1 | — | 0100-giac-1.js |
| listOf | 4296 | 1 | — | 0100-giac-1.js |
| casCheck | 4297 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4405 | 5 | — | 0100-giac-1.js |
| casDefinite | 4415 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4467 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4499 | 23 | — | 0100-giac-1.js |
| topSplit | 4523 | 9 | — | 0100-giac-1.js |
| casAngled | 4538 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4544 | 12 | — | 0100-giac-1.js |
| casTry | 4556 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4691 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4710 | 65 | — | 0100-giac-1.js |
| topArgs | 4776 | 10 | — | 0100-giac-1.js |
| engineForm | 4790 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4791 | 77 | — | 0100-giac-1.js |
| exactAgain | 4879 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4890 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4927 | 15 | — | 0100-giac-1.js |
| quantityName | 4942 | 1 | — | 0100-giac-1.js |
| dimText | 4944 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4956 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4961 | 25 | — | 0100-giac-1.js |
| showPreview | 4994 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5006 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5007 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5008 | 36 | — | 0100-giac-1.js |
| inchHint | 5047 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5058 | 1 | — | 0100-giac-1.js |
| symbolNote | 5061 | 20 | — | 0100-giac-1.js |
| inchNote | 5081 | 11 | — | 0100-giac-1.js |
| cutMessage | 5093 | 6 | — | 0100-giac-1.js |
| commit | 5111 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5123 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5388 | 1 | — | 0100-giac-1.js |
| keptStale | 5389 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5391 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5395 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5402 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5446 | 19 | — | 0100-giac-1.js |
| releaseKept | 5467 | 31 | kept | 0100-giac-1.js |
| keptCut | 5503 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5551 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5574 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5584 | 16 | — | 0100-giac-1.js |
| definitionMade | 5600 | 27 | — | 0100-giac-1.js |
| setInput | 5627 | 8 | — | 0100-giac-1.js |
| hasAns | 5641 | 1 | — | 0110-giac-2.js |
| ansResolved | 5642 | 13 | — | 0110-giac-2.js |
| ansAgain | 5660 | 22 | ansLater | 0110-giac-2.js |
| announce | 5705 | 7 | — | 0110-giac-2.js |
| formBoxes | 5738 | 1 | — | 0110-giac-2.js |
| cfRow | 5740 | 1 | — | 0110-giac-2.js |
| cfCol | 5741 | 1 | — | 0110-giac-2.js |
| cfOp | 5742 | 1 | — | 0110-giac-2.js |
| cfBig | 5743 | 1 | — | 0110-giac-2.js |
| cfT | 5744 | 1 | — | 0110-giac-2.js |
| cfLbl | 5745 | 1 | — | 0110-giac-2.js |
| textWidth | 5845 | 1 | — | 0110-giac-2.js |
| cfTeX | 5847 | 1 | — | 0110-giac-2.js |
| renderTeX | 5848 | 4 | — | 0110-giac-2.js |
| scanBox | 5856 | 11 | — | 0110-giac-2.js |
| boxText | 5868 | 5 | — | 0110-giac-2.js |
| isName | 5873 | 1 | — | 0110-giac-2.js |
| asUnknown | 5876 | 5 | — | 0110-giac-2.js |
| formUnknown | 5884 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5886 | 9 | — | 0110-giac-2.js |
| formVar | 5896 | 5 | — | 0110-giac-2.js |
| formValue | 5901 | 10 | — | 0110-giac-2.js |
| eqNames | 5912 | 4 | — | 0110-giac-2.js |
| countEq | 5916 | 1 | — | 0110-giac-2.js |
| formProblems | 5918 | 36 | — | 0110-giac-2.js |
| formMissing | 5955 | 9 | — | 0110-giac-2.js |
| openForm | 5965 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6088 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6150 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6174 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6224 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6228 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6263 | 7 | — | 0110-giac-2.js |
| showCellPos | 6270 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6275 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6303 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6313 | 1 | — | 0110-giac-2.js |
| buildEquations | 6314 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6348 | 2 | — | 0110-giac-2.js |
| removeEquation | 6350 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6361 | 6 | — | 0110-giac-2.js |
| eqSide | 6368 | 5 | — | 0110-giac-2.js |
| solveExpr | 6373 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6387 | 4 | — | 0110-giac-2.js |
| closeForm | 6391 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6403 | 4 | — | 0110-giac-2.js |
| focusBox | 6410 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6419 | 11 | — | 0110-giac-2.js |
| formEnter | 6433 | 17 | — | 0110-giac-2.js |
| formChanged | 6450 | 67 | — | 0110-giac-2.js |
| revealResult | 6521 | 14 | — | 0110-giac-2.js |
| formInsert | 6536 | 17 | — | 0110-giac-2.js |
| formCalculate | 6553 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6586 | 8 | — | 0110-giac-2.js |
| formRestore | 6594 | 8 | — | 0110-giac-2.js |
| formRemember | 6603 | 19 | — | 0110-giac-2.js |
| keepDraft | 6625 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6630 | 5 | — | 0110-giac-2.js |
| formStep | 6636 | 14 | — | 0110-giac-2.js |
| formClear | 6650 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6661 | 23 | — | 0110-giac-2.js |
| matrixCells | 6685 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6695 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6708 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6725 | 11 | — | 0110-giac-2.js |
| pasteValue | 6738 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6746 | 10 | — | 0110-giac-2.js |
| pastedValues | 6757 | 12 | — | 0110-giac-2.js |
| pasteText | 6771 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6777 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6844 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6853 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6882 | 27 | — | 0110-giac-2.js |
| parseBlock | 6909 | 17 | — | 0110-giac-2.js |
| formPaste | 6926 | 42 | — | 0110-giac-2.js |
| splitTop | 6970 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6981 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7024 | 8 | — | 0110-giac-2.js |
| hasX | 7038 | 1 | — | 0110-giac-2.js |
| hasVar | 7039 | 1 | — | 0110-giac-2.js |
| r6 | 7040 | 1 | — | 0110-giac-2.js |
| eqVars | 7041 | 4 | — | 0110-giac-2.js |
| formGraphable | 7045 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7065 | 11 | — | 0110-giac-2.js |
| around | 7076 | 1 | — | 0110-giac-2.js |
| pairText | 7077 | 1 | — | 0110-giac-2.js |
| formGraph | 7078 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7162 | 11 | — | 0120-giac-3.js |
| plotSystem | 7174 | 15 | — | 0120-giac-3.js |
| matrixRows | 7200 | 15 | — | 0120-giac-3.js |
| graphRoute | 7215 | 32 | — | 0120-giac-3.js |
| graphOf | 7247 | 23 | — | 0120-giac-3.js |
| graphLabel | 7271 | 2 | — | 0120-giac-3.js |
| plottable | 7278 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7287 | 1 | — | 0120-giac-3.js |
| beforeClose | 7289 | 4 | — | 0120-giac-3.js |
| selectBox | 7295 | 17 | — | 0120-giac-3.js |
| firstPart | 7314 | 5 | — | 0120-giac-3.js |
| referenceParts | 7332 | 1 | — | 0120-giac-3.js |
| referenceText | 7333 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7334 | 1 | — | 0120-giac-3.js |
| lineRefs | 7336 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7337 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7359 | 16 | — | 0120-giac-3.js |
| rowValue | 7380 | 7 | — | 0120-giac-3.js |
| insertText | 7390 | 7 | — | 0120-giac-3.js |
| wrapValue | 7397 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7411 | 7 | — | 0120-giac-3.js |
| roundHowText | 7419 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7425 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7450 | 4 | — | 0120-giac-3.js |
| halfUlp | 7455 | 5 | — | 0120-giac-3.js |
| keptValue | 7467 | 7 | — | 0120-giac-3.js |
| applyUnc | 7476 | 10 | — | 0120-giac-3.js |
| settlePM | 7490 | 1 | — | 0120-giac-3.js |
| settleUnc | 7495 | 21 | — | 0120-giac-3.js |
| pmRight | 7534 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7535 | 1 | — | 0120-giac-3.js |
| lossKind | 7536 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7551 | 1 | — | 0120-giac-3.js |
| lossFound | 7554 | 17 | — | 0120-giac-3.js |
| settleLoss | 7573 | 31 | — | 0120-giac-3.js |
| lossPreview | 7606 | 6 | — | 0120-giac-3.js |
| decParts | 7614 | 6 | — | 0120-giac-3.js |
| sigDigits | 7621 | 1 | — | 0120-giac-3.js |
| roundSig | 7623 | 12 | — | 0120-giac-3.js |
| decAgree | 7636 | 7 | — | 0120-giac-3.js |
| curPrecision | 7644 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7648 | 1 | — | 0120-giac-3.js |
| ansBack | 7664 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7683 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7686 | 1 | — | 0120-giac-3.js |
| bigTried | 7687 | 1 | — | 0120-giac-3.js |
| hpGet | 7688 | 1 | — | 0120-giac-3.js |
| selUnc | 7692 | 5 | — | 0120-giac-3.js |
| lineUsable | 7698 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7700 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7704 | 5 | — | 0120-giac-3.js |
| refApprox | 7710 | 10 | — | 0120-giac-3.js |
| refineRefs | 7724 | 30 | — | 0120-giac-3.js |
| lineAgain | 7759 | 1 | — | 0120-giac-3.js |
| bigExact | 7760 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7802 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7814 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7820 | 4 | — | 0120-giac-3.js |
| insertResult | 7825 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7863 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7872 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7874 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7880 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7881 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7889 | 1 | — | 0120-giac-3.js |
| renderHistory | 7897 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7936 | 4 | — | 0120-giac-3.js |
| drawOlder | 7940 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7955 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7959 | 12 | — | 0120-giac-3.js |
| historyItem | 7972 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8035 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8061 | 16 | — | 0120-giac-3.js |
| oneItems | 8083 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8084 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8085 | 11 | — | 0120-giac-3.js |
| oneLines | 8096 | 14 | — | 0120-giac-3.js |
| edgeFade | 8112 | 6 | — | 0120-giac-3.js |
| fadeSel | 8122 | 1 | — | 0120-giac-3.js |
| fadesIn | 8123 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8136 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8145 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8171 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8222 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8223 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8231 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8265 | 92 | — | 0120-giac-3.js |
| functionOfX | 8360 | 8 | — | 0120-giac-3.js |
| outerParens | 8369 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8388 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8447 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8457 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8467 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8480 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8484 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8496 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8508 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8511 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8531 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8537 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8538 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8545 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8574 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8575 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8579 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8599 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8712 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8759 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8948 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9013 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9045 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9065 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10177 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10189 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10212 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10215 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10219 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10236 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10240 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10241 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10253 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10264 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10326 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10365 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10483 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10525 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10532 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10533 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10546 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10547 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10548 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10554 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10580 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10588 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10654 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10696 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10705 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10714 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10723 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10733 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10747 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10763 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10768 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10780 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10781 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10782 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10784 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10787 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10794 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10806 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10807 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10809 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10818 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10821 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10832 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10833 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10850 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10866 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10881 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10895 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10896 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10898 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10945 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10963 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10971 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10992 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10993 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11004 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11017 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11051 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11065 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11219 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11228 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11246 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11255 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11276 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11282 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11303 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11309 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11319 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11334 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11366 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11371 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11410 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11439 | 17 | — | 0150-a-line-of-the.js |
| panel | 11458 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11503 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11570 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11578 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11599 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11604 | 14 | — | 0160-examples.js |
| runStarter | 11618 | 6 | nextOpts | 0160-examples.js |
| useExample | 11768 | 5 | — | 0160-examples.js |
| openExamples | 11773 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11807 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11842 | 7 | — | 0170-catalogs.js |
| catName | 11886 | 1 | — | 0170-catalogs.js |
| openCatalog | 12005 | 73 | — | 0170-catalogs.js |
| catalogRow | 12078 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12111 | 11 | — | 0170-catalogs.js |
| useItem | 12122 | 5 | — | 0170-catalogs.js |
| unitText | 12164 | 5 | — | 0170-catalogs.js |
| loadSugData | 12169 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12176 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12204 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12220 | 15 | — | 0170-catalogs.js |
| unitsIn | 12237 | 14 | — | 0170-catalogs.js |
| unitNote | 12251 | 1 | — | 0170-catalogs.js |
| conversionChips | 12253 | 13 | — | 0170-catalogs.js |
| nameChips | 12268 | 40 | — | 0170-catalogs.js |
| unitCategory | 12309 | 4 | — | 0170-catalogs.js |
| showSuggest | 12313 | 11 | — | 0170-catalogs.js |
| applySuggest | 12325 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12346 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12388 | 62 | — | 0170-catalogs.js |
| argContext | 12455 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12473 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12509 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12537 | 1 | — | 0180-plot.js |
| topParts | 12539 | 12 | — | 0180-plot.js |
| topEquals | 12552 | 9 | — | 0180-plot.js |
| lineItems | 12564 | 28 | — | 0180-plot.js |
| equal2dKey | 12596 | 1 | — | 0180-plot.js |
| equal2dFor | 12597 | 9 | — | 0180-plot.js |
| plotItems | 12606 | 7 | — | 0180-plot.js |
| itemDefines | 12616 | 1 | — | 0180-plot.js |
| boxKind | 12630 | 1 | — | 0180-plot.js |
| tRange | 12632 | 1 | — | 0180-plot.js |
| sampleCurve | 12634 | 27 | — | 0180-plot.js |
| marchCells | 12663 | 48 | — | 0180-plot.js |
| gridAxis | 12711 | 1 | — | 0180-plot.js |
| computeImplicit | 12713 | 50 | — | 0180-plot.js |
| implicitWindow | 12764 | 8 | — | 0180-plot.js |
| shownExpr | 12775 | 1 | — | 0180-plot.js |
| setItems | 12776 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12816 | 1 | — | 0190-sliders.js |
| sliderLetters | 12818 | 13 | — | 0190-sliders.js |
| withSliders | 12832 | 4 | — | 0190-sliders.js |
| sliderOf | 12839 | 9 | — | 0190-sliders.js |
| sliderSet | 12848 | 5 | — | 0190-sliders.js |
| sliderNum | 12854 | 5 | — | 0190-sliders.js |
| sliderValues | 12859 | 5 | — | 0190-sliders.js |
| sliderShown | 12864 | 1 | — | 0190-sliders.js |
| sliderBox | 12867 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12993 | 22 | — | 0190-sliders.js |
| sliderGif | 13017 | 39 | — | 0190-sliders.js |
| frameWithBand | 13057 | 12 | — | 0190-sliders.js |
| closedCurve | 13071 | 6 | — | 0190-sliders.js |
| selfCrossings | 13083 | 35 | — | 0190-sliders.js |
| crossesItself | 13118 | 38 | — | 0190-sliders.js |
| overlapShare | 13159 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13195 | 1 | — | 0190-sliders.js |
| curveValue | 13196 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13210 | 23 | — | 0190-sliders.js |
| computeCurves | 13233 | 9 | — | 0190-sliders.js |
| curvesBox | 13243 | 8 | — | 0190-sliders.js |
| drawCurves | 13251 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13271 | 10 | — | 0190-sliders.js |
| openPlot | 13281 | 197 | — | 0190-sliders.js |
| openPlotWith | 13486 | 30 | — | 0190-sliders.js |
| askEngine | 13522 | 4 | — | 0190-sliders.js |
| numValue | 13530 | 4 | — | 0190-sliders.js |
| exactText | 13535 | 4 | — | 0190-sliders.js |
| applyPending | 13540 | 45 | — | 0190-sliders.js |
| compute | 13585 | 92 | — | 0190-sliders.js |
| autoView | 13677 | 50 | — | 0190-sliders.js |
| ctlRoom | 13728 | 4 | — | 0190-sliders.js |
| withoutRoom | 13733 | 5 | — | 0190-sliders.js |
| gifRoom | 13739 | 5 | — | 0190-sliders.js |
| niceStep | 13744 | 6 | — | 0190-sliders.js |
| engineNum | 13751 | 3 | — | 0190-sliders.js |
| fmt | 13755 | 7 | — | 0190-sliders.js |
| gridValues | 13764 | 8 | — | 0190-sliders.js |
| viewOk | 13773 | 4 | — | 0190-sliders.js |
| draw | 13777 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13888 | 27 | — | 0190-sliders.js |
| shortValue | 13917 | 10 | — | 0190-sliders.js |
| zoom | 13927 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13958 | 134 | — | 0190-sliders.js |
| showPoint | 14092 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14118 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14167 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14168 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14173 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14189 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14193 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14194 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14209 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14236 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14246 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14267 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14323 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14324 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14326 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14335 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14346 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14357 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14368 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14392 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14405 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14426 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14433 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14440 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14459 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14477 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14479 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14492 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14519 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14521 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14526 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14539 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14547 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14549 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14568 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14591 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14597 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14604 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14623 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14649 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14661 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14674 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14681 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14682 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14684 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14685 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14692 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14710 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14737 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14805 | 56 | — | 0230-area.js |
| syncAreaBox | 14862 | 8 | — | 0230-area.js |
| setAreaOpen | 14872 | 11 | — | 0230-area.js |
| revToggled | 14885 | 11 | — | 0230-area.js |
| revFailed | 14904 | 6 | — | 0230-area.js |
| revLit | 14910 | 1 | — | 0230-area.js |
| revTo3d | 14911 | 25 | — | 0230-area.js |
| revHint | 14938 | 13 | — | 0230-area.js |
| revReady | 14953 | 7 | — | 0230-area.js |
| buildShapes | 14964 | 27 | — | 0230-area.js |
| buildShapes2d | 14991 | 1 | — | 0230-area.js |
| drawShape2d | 14994 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15005 | 19 | — | 0230-area.js |
| areaG | 15024 | 1 | — | 0230-area.js |
| areaTyped | 15028 | 1 | — | 0230-area.js |
| areaPairChanged | 15029 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15096 | 16 | — | 0230-area.js |
| findCrossings | 15114 | 32 | — | 0230-area.js |
| niceNumber | 15148 | 14 | — | 0230-area.js |
| short | 15162 | 1 | — | 0230-area.js |
| numberPart | 15164 | 4 | — | 0230-area.js |
| splitRoots | 15169 | 8 | — | 0230-area.js |
| computeArea | 15180 | 10 | — | 0230-area.js |
| areaKey | 15191 | 4 | — | 0230-area.js |
| showAreaMode | 15195 | 7 | — | 0230-area.js |
| setAreaMode | 15202 | 11 | — | 0230-area.js |
| revealArea | 15214 | 9 | — | 0230-area.js |
| computeAreaOnly | 15224 | 72 | — | 0230-area.js |
| numberPartVec | 15296 | 1 | — | 0230-area.js |
| seriesY | 15299 | 11 | — | 0230-area.js |
| drawArea | 15310 | 88 | — | 0230-area.js |
| fmtK | 15399 | 5 | — | 0230-area.js |
| revState | 15405 | 4 | — | 0230-area.js |
| revUndoable | 15409 | 12 | — | 0230-area.js |
| revRestore | 15421 | 7 | — | 0230-area.js |
| revOpen | 15429 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15448 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15449 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15451 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15456 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15468 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15471 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15485 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15519 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15526 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15534 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15554 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15564 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15568 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15623 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15625 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15763 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15790 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15870 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16014 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16046 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16059 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16075 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16076 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16078 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16090 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16103 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16110 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16114 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16125 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16331 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16348 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16514 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16532 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16535 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16559 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16579 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16586 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16611 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16624 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16690 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16804 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16839 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16852 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16882 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16904 | 1 | — | 0260-volume.js |
| shapeTo3d | 16906 | 7 | — | 0260-volume.js |
| buildVolume3d | 16913 | 143 | — | 0260-volume.js |
| volumeAuto | 17058 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17070 | 6 | — | 0260-volume.js |
| drawSphere | 17078 | 25 | — | 0260-volume.js |
| clearVolume | 17104 | 8 | — | 0260-volume.js |
| setVolumeShade | 17114 | 15 | — | 0260-volume.js |
| solidNow | 17137 | 7 | — | 0260-volume.js |
| showSolidValues | 17144 | 17 | — | 0260-volume.js |
| solidRefresh | 17162 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17167 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17174 | 30 | — | 0260-volume.js |
| volumeSetup | 17205 | 10 | — | 0260-volume.js |
| realRegion | 17225 | 9 | — | 0260-volume.js |
| findRealRegion | 17234 | 58 | — | 0260-volume.js |
| signChanges | 17293 | 9 | — | 0260-volume.js |
| polar | 17302 | 1 | — | 0260-volume.js |
| regionExpr | 17305 | 6 | — | 0260-volume.js |
| regionNumeric | 17313 | 10 | — | 0260-volume.js |
| regionDigits | 17324 | 1 | — | 0260-volume.js |
| regionExact | 17330 | 1 | — | 0260-volume.js |
| regionIntegral | 17333 | 9 | — | 0260-volume.js |
| aboutValue | 17343 | 1 | — | 0260-volume.js |
| computeVolume | 17346 | 32 | — | 0260-volume.js |
| encOffer | 17381 | 9 | — | 0260-volume.js |
| computeSurface | 17392 | 64 | — | 0260-volume.js |
| encD | 17479 | 1 | — | 0260-volume.js |
| encGrid | 17481 | 5 | — | 0260-volume.js |
| encParts | 17487 | 22 | — | 0260-volume.js |
| encEdge | 17511 | 14 | — | 0260-volume.js |
| nearSimples | 17526 | 12 | — | 0260-volume.js |
| nearSimple | 17538 | 1 | — | 0260-volume.js |
| shiftSq | 17540 | 1 | — | 0260-volume.js |
| encValues | 17542 | 1 | — | 0260-volume.js |
| encRound | 17544 | 39 | — | 0260-volume.js |
| encRect | 17585 | 33 | — | 0260-volume.js |
| encSum | 17620 | 28 | — | 0260-volume.js |
| encNumeric | 17650 | 6 | — | 0260-volume.js |
| encText | 17657 | 12 | — | 0260-volume.js |
| encExpr | 17671 | 13 | — | 0260-volume.js |
| encIntegral | 17686 | 20 | — | 0260-volume.js |
| encRegion | 17709 | 34 | — | 0260-volume.js |
| computeEnclosed | 17744 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17834 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17835 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17849 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17866 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17868 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17967 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18039 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18056 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18056 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18058 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18065 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18080 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18088 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18094 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18128 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18138 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18150 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18234 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18240 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18258 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18331 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18333 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18342 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18367 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18398 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18464 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18484 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18497 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18508 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18509 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18515 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18565 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18566 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18572 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18596 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18605 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18636 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18643 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18646 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18653 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18671 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18675 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18698 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18705 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18710 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18711 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18894 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18907 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18957 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18965 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18981 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19015 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19033 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19034 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19041 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19047 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19059 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19064 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19079 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19098 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19119 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19169 | 10 | — | 0290-3d-plot-1.js |
| labText | 19180 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19183 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19184 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19195 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19210 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19215 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19234 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19249 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19278 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19280 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19282 | 1 | — | 0290-3d-plot-1.js |
| digits | 19284 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19294 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19298 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19305 | 29 | — | 0290-3d-plot-1.js |
| digText | 19335 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19344 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19346 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19348 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19352 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19364 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19444 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19453 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19469 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19476 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19645 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19672 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19701 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19722 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19734 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19747 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19760 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19820 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19823 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19852 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19930 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19961 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20003 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20049 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20056 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20062 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20071 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20076 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20082 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20083 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20084 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20088 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20089 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20090 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20098 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20150 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20174 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20231 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20261 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20292 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20316 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20323 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20378 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20385 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20596 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20615 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20658 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20661 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20662 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20664 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20668 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20674 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20789 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20837 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20857 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20992 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21005 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21062 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21183 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21348 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21391 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21591 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21612 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21614 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21625 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21644 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21675 | 1 | — | 0310-3d-plot-3.js |
| pp | 21677 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21680 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21687 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21697 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21704 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21742 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21782 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21790 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21797 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21827 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21829 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21836 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21853 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21867 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21942 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22057 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22127 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22156 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22209 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22234 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22293 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22305 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22557 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22561 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23344 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23357 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23378 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23409 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23629 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23630 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23632 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23641 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23642 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23644 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23647 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23648 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23654 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23665 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23666 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23679 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23712 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23726 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23746 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23769 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23793 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23814 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23829 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23849 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23874 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23884 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23907 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23936 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24460 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24466 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24468 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24487 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24545 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24549 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24555 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24563 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24575 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24777 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24780 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24783 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24784 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24785 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24811 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24818 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24830 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24839 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24859 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24882 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24888 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24892 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24911 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24949 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24993 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25027 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25029 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25030 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25036 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25038 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25050 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25063 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25075 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25086 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25105 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25118 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25140 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25147 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25159 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25164 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25209 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25237 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25252 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25289 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25357 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25568 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25593 | 14 | — | 0380-user-definitions.js |
| noteNames | 25608 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25624 | 26 | — | 0380-user-definitions.js |
| renameDef | 25654 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25663 | 1 | — | 0380-user-definitions.js |
| openDefs | 25664 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25811 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25819 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25838 | 9 | — | 0390-exchange-rates.js |
| openRates | 25847 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25881 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25891 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25892 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25901 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25912 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25922 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25966 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25987 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25999 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26012 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26025 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26026 | 28 | — | 0400-history-search-selection.js |
| selKey | 26059 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26060 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26084 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26109 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26117 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26145 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26153 | 12 | — | 0400-history-search-selection.js |
| selMore | 26165 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26238 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26243 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26255 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26256 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26272 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26281 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26306 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26331 | 12 | — | 0410-memory-keys.js |
| showMemory | 26343 | 6 | — | 0410-memory-keys.js |
| memOp | 26355 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26372 | 3 | — | 0410-memory-keys.js |
| memAdd | 26375 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26425 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26442 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26452 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26458 | 5 | — | 0420-what-is-new.js |
| closeNews | 26465 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26466 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26511 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26534 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26535 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26538 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26549 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26551 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26580 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26590 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26595 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26604 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26654 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26656 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26672 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26681 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26690 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26708 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26730 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26748 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26757 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26774 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26777 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26783 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26792 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26802 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26813 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26836 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26857 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26858 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26872 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26878 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26884 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26899 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27003 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27010 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27038 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27044 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27053 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27060 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27069 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27074 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27079 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27080 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27081 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27090 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27095 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27106 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27113 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27137 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27140 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27157 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27188 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27195 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27198 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27201 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27205 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27216 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27235 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27453 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27471 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27473 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27481 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27484 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27493 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27500 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27507 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27535 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27536 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27540 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27552 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27566 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27628 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27661 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27750 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27763 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27796 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27859 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27861 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27897 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27904 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27906 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27907 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27909 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27909 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27910 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27912 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27914 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27915 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27918 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27922 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27922 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27924 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27925 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27926 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27928 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27930 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27943 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27949 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27952 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27953 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27957 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28018 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28028 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28038 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28141 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28216 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28266 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28339 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28379 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28384 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28390 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28448 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28455 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28457 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28477 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28478 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28479 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28481 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28484 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28485 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28531 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28546 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28550 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28556 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28562 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28608 | 1 | — | 0450-conversion.js |
| fuelFrom | 28609 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28612 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28631 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28633 | 5 | — | 0460-statistics-1.js |
| statNum | 28639 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28654 | 5 | — | 0460-statistics-1.js |
| statVal | 28663 | 4 | — | 0460-statistics-1.js |
| statPlain | 28675 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28686 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28698 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28710 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28723 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28730 | 4 | — | 0460-statistics-1.js |
| statMedian | 28740 | 1 | — | 0460-statistics-1.js |
| statSum | 28744 | 5 | — | 0460-statistics-1.js |
| statOne | 28750 | 17 | — | 0460-statistics-1.js |
| allSame | 28770 | 1 | — | 0460-statistics-1.js |
| statLine | 28773 | 17 | — | 0460-statistics-1.js |
| statR2 | 28792 | 10 | — | 0460-statistics-1.js |
| statModels | 28803 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28922 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28932 | 14 | — | 0460-statistics-1.js |
| slipKey | 28974 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28976 | 155 | — | 0460-statistics-1.js |
| importDecode | 29146 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29163 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29184 | 7 | — | 0460-statistics-1.js |
| importParse | 29192 | 33 | — | 0460-statistics-1.js |
| importFailText | 29225 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29236 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29251 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29326 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29350 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29356 | 2 | — | 0460-statistics-1.js |
| noteWord | 29360 | 1 | — | 0460-statistics-1.js |
| noteUses | 29362 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29376 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30046 | 9 | — | 0460-statistics-1.js |
| DISTS | 30056 | 7 | — | 0460-statistics-1.js |
| distCheck | 30065 | 7 | — | 0460-statistics-1.js |
| distPdf | 30073 | 14 | — | 0460-statistics-1.js |
| distMoments | 30108 | 7 | — | 0470-statistics-2.js |
| distRange | 30115 | 8 | — | 0470-statistics-2.js |
| distExpr | 30129 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30146 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30189 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30217 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30233 | 8 | — | 0470-statistics-2.js |
| tickNum | 30241 | 1 | — | 0470-statistics-2.js |
| binStep | 30245 | 10 | — | 0470-statistics-2.js |
| statPoly | 30256 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30277 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30279 | 1 | — | 0470-statistics-2.js |
| statsNow | 30285 | 1 | — | 0470-statistics-2.js |
| statsWith | 30292 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30304 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30327 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30341 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31078 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31443 | 1 | — | 0480-tools-1.js |
| toolMatches | 31444 | 6 | — | 0480-tools-1.js |
| toolTexts | 31455 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31468 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31477 | 4 | — | 0480-tools-1.js |
| toolMoment | 31486 | 1 | — | 0480-tools-1.js |
| toolCopy | 31487 | 1 | — | 0480-tools-1.js |
| toolKeep | 31488 | 1 | — | 0480-tools-1.js |
| toolMemo | 31490 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31491 | 1 | — | 0480-tools-1.js |
| itApi | 31492 | 8 | — | 0480-tools-1.js |
| loadCAD | 31501 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31507 | 4 | — | 0480-tools-1.js |
| cadApi | 31511 | 12 | — | 0480-tools-1.js |
| openCAD | 31523 | 4 | — | 0480-tools-1.js |
| pickCad | 31529 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31554 | 8 | — | 0480-tools-1.js |
| cadArrived | 31562 | 26 | — | 0480-tools-1.js |
| loadAR | 31589 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31592 | 4 | — | 0480-tools-1.js |
| arApi | 31598 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31605 | 3 | — | 0480-tools-1.js |
| loadTech | 31611 | 4 | — | 0480-tools-1.js |
| jsonOf | 31615 | 1 | — | 0480-tools-1.js |
| techApi | 31616 | 23 | — | 0480-tools-1.js |
| openTech | 31639 | 3 | — | 0480-tools-1.js |
| addToolLine | 31644 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31658 | 1 | — | 0480-tools-1.js |
| itKindOf | 31663 | 15 | — | 0480-tools-1.js |
| itWork | 31678 | 4 | — | 0480-tools-1.js |
| itPreview | 31683 | 8 | — | 0480-tools-1.js |
| itCommit | 31692 | 8 | — | 0480-tools-1.js |
| updateItBand | 31703 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31719 | 3 | — | 0480-tools-1.js |
| useTool | 31722 | 11 | — | 0480-tools-1.js |
| toolRow | 31733 | 5 | — | 0480-tools-1.js |
| openTools | 31738 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31804 | 2 | — | 0480-tools-1.js |
| PV | 31807 | 23 | — | 0480-tools-1.js |
| PHYS | 31832 | 144 | — | 0480-tools-1.js |
| sigDigits | 31977 | 8 | — | 0480-tools-1.js |
| sigRound | 31987 | 13 | — | 0480-tools-1.js |
| unitShow | 32001 | 1 | — | 0480-tools-1.js |
| supNum | 32002 | 1 | — | 0480-tools-1.js |
| unitDim | 32005 | 8 | — | 0480-tools-1.js |
| physValue | 32015 | 11 | — | 0480-tools-1.js |
| physParse | 32027 | 6 | — | 0480-tools-1.js |
| physSolve | 32034 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32074 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32275 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32276 | 1 | — | 0480-tools-1.js |
| prRng | 32279 | 5 | — | 0480-tools-1.js |
| prGcd | 32284 | 1 | — | 0480-tools-1.js |
| prQ | 32285 | 1 | — | 0480-tools-1.js |
| prQtext | 32286 | 1 | — | 0480-tools-1.js |
| prPoly | 32289 | 9 | — | 0480-tools-1.js |
| prMake | 32299 | 75 | — | 0480-tools-1.js |
| prSteps | 32375 | 1 | — | 0480-tools-1.js |
| prAsk | 32376 | 6 | — | 0480-tools-1.js |
| prAnswer | 32383 | 8 | — | 0480-tools-1.js |
| prParts | 32392 | 7 | — | 0480-tools-1.js |
| prJudge | 32400 | 23 | — | 0480-tools-1.js |
| prHint | 32424 | 11 | — | 0480-tools-1.js |
| prRedo | 32435 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32436 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32437 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32441 | 2 | — | 0480-tools-1.js |
| prIsIT | 32443 | 1 | — | 0480-tools-1.js |
| prSub | 32444 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32445 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32446 | 76 | — | 0480-tools-1.js |
| prAskIT | 32522 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32548 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32560 | 18 | — | 0480-tools-1.js |
| prHintIT | 32579 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32607 | 32 | — | 0480-tools-1.js |
| itGoName | 32755 | 6 | — | 0490-tools-2.js |
| itGo | 32761 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32766 | 23 | — | 0490-tools-2.js |
| openITIndex | 32789 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32803 | 13 | — | 0490-tools-2.js |
| prPrint | 32816 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32826 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32936 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33020 | 1 | — | 0490-tools-2.js |
| cardOf | 33029 | 1 | — | 0490-tools-2.js |
| levelName | 33030 | 1 | — | 0490-tools-2.js |
| openLearn | 33031 | 30 | — | 0490-tools-2.js |
| cardGraph | 33062 | 34 | — | 0490-tools-2.js |
| cardExample | 33099 | 18 | — | 0490-tools-2.js |
| cardSection | 33117 | 1 | — | 0490-tools-2.js |
| symLearned | 33134 | 1 | — | 0490-tools-2.js |
| symDictInto | 33135 | 26 | — | 0490-tools-2.js |
| symExample | 33163 | 5 | — | 0490-tools-2.js |
| symSlider | 33169 | 25 | — | 0490-tools-2.js |
| openSymCard | 33195 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33222 | 33 | — | 0490-tools-2.js |
| openCard | 33256 | 34 | — | 0490-tools-2.js |
| autoArgs | 33291 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33301 | 27 | — | 0490-tools-2.js |
| keyWhere | 33332 | 8 | — | 0490-tools-2.js |
| howShown | 33340 | 1 | — | 0490-tools-2.js |
| howGo | 33341 | 1 | — | 0490-tools-2.js |
| howRow | 33342 | 9 | — | 0490-tools-2.js |
| cardForLine | 33352 | 24 | — | 0490-tools-2.js |
| cardKeys | 33377 | 1 | — | 0490-tools-2.js |
| cardHow | 33382 | 7 | — | 0490-tools-2.js |
| lsE | 33390 | 1 | — | 0490-tools-2.js |
| lsS | 33391 | 1 | — | 0490-tools-2.js |
| lessonFill | 33402 | 10 | — | 0490-tools-2.js |
| prHow | 33413 | 1 | — | 0490-tools-2.js |
| unitSheet | 33416 | 10 | — | 0490-tools-2.js |
| newestLine | 33429 | 1 | — | 0490-tools-2.js |
| openToolId | 33430 | 1 | — | 0490-tools-2.js |
| open3dTry | 33431 | 7 | — | 0490-tools-2.js |
| needLine | 33438 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33439 | 36 | — | 0490-tools-2.js |
| openAppCard | 33475 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33494 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33499 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33507 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33519 | 8 | — | 0500-lists.js |
| openLists | 33527 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33537 | 45 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33599 | 2 | — | 0510-result-actions.js |
| copyActs | 33601 | 1 | — | 0510-result-actions.js |
| valueSheet | 33602 | 6 | — | 0510-result-actions.js |
| resultSheet | 33610 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33624 | 7 | — | 0510-result-actions.js |
| keepResult | 33636 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33803 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34005 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34042 | 10 | — | 0520-settings.js |
| fitBar | 34058 | 8 | — | 0520-settings.js |
| fitEntry | 34076 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34092 | 10 | — | 0520-settings.js |
| precisionSheet | 34103 | 14 | — | 0520-settings.js |
| cycle | 34117 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34143 | 5 | — | 0530-about.js |
| shareApp | 34149 | 6 | — | 0530-about.js |
| sendFeedback | 34157 | 9 | — | 0530-about.js |
| openAbout | 34166 | 51 | — | 0530-about.js |
| loadLicenses | 34218 | 10 | — | 0530-about.js |
| openLicenses | 34228 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34258 | 1 | — | 0540-pro.js |
| proPrompt | 34264 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34301 | 5 | — | 0540-pro.js |
| openTerms | 34309 | 1 | — | 0540-pro.js |
| cautionLine | 34315 | 4 | — | 0540-pro.js |
| joinSentences | 34320 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34325 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34337 | 1 | — | 0540-pro.js |
| PRO_LINE | 34339 | 24 | — | 0540-pro.js |
| PRO_INFO | 34364 | 32 | — | 0540-pro.js |
| proFeatures | 34400 | 7 | — | 0540-pro.js |
| proIco | 34430 | 6 | — | 0540-pro.js |
| freeFeatures | 34437 | 6 | — | 0540-pro.js |
| openPro | 34443 | 7 | — | 0540-pro.js |
| proStrip | 34454 | 18 | — | 0540-pro.js |
| fillPro | 34472 | 78 | — | 0540-pro.js |
| buyPro | 34550 | 4 | — | 0540-pro.js |
| restorePro | 34554 | 5 | — | 0540-pro.js |
| proChanged | 34560 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34576 | 30 | — | 0550-export.js |
| plainNumber | 34611 | 4 | — | 0550-export.js |
| clearHistImport | 34623 | 4 | histImport | 0550-export.js |
| importHistory | 34627 | 6 | histImport | 0550-export.js |
| csvContext | 34648 | 6 | — | 0550-export.js |
| readContext | 34654 | 13 | — | 0550-export.js |
| mapSnapshot | 34667 | 1 | — | 0550-export.js |
| fitFormOk | 34672 | 1 | — | 0550-export.js |
| histArith | 34678 | 28 | — | 0550-export.js |
| histValueOk | 34706 | 1 | — | 0550-export.js |
| histDec | 34714 | 1 | — | 0550-export.js |
| histKindCell | 34722 | 1 | — | 0550-export.js |
| histValueCell | 34729 | 1 | — | 0550-export.js |
| histSolFits | 34732 | 9 | — | 0550-export.js |
| histValueFits | 34744 | 21 | — | 0550-export.js |
| histToolFromFile | 34769 | 15 | — | 0550-export.js |
| histKeyExpr | 34785 | 1 | — | 0550-export.js |
| histFromComma | 34787 | 7 | — | 0550-export.js |
| histFromFile | 34798 | 6 | — | 0550-export.js |
| histExprFromFile | 34807 | 4 | — | 0550-export.js |
| histMinute | 34813 | 1 | — | 0550-export.js |
| histFileSame | 34826 | 23 | — | 0550-export.js |
| histAnswerKey | 34852 | 6 | — | 0550-export.js |
| histSameLine | 34861 | 2 | — | 0550-export.js |
| renumberRead | 34867 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34882 | 6 | — | 0550-export.js |
| parseHistoryFile | 34889 | 91 | — | 0550-export.js |
| histCsvKey | 35005 | 1 | — | 0550-export.js |
| readHistoryFile | 35014 | 85 | histPinned | 0550-export.js |
| historyFileText | 35103 | 1 | — | 0550-export.js |
| exportHistory | 35106 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35137 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35142 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35150 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35160 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35166 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35175 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35193 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35223 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35246 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35253 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35288 | 7 | — | 0570-back-pause.js |
| resetKeys | 35299 | 5 | — | 0570-back-pause.js |
| resetSheet | 35304 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35329 | 12 | — | 0570-back-pause.js |
| undoReady | 35343 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35347 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35349 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35352 | 7 | — | 0570-back-pause.js |
| resetAll | 35359 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35389 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35398 | 23 | — | 0570-back-pause.js |
| defsOf | 35421 | 1 | — | 0570-back-pause.js |
| namesGone | 35423 | 10 | — | 0570-back-pause.js |
| putBackLater | 35436 | 7 | — | 0570-back-pause.js |
| lostSheet | 35445 | 10 | — | 0570-back-pause.js |
| resetUndo | 35455 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35516 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35525 | 4 | — | 0570-back-pause.js |
| plainObj | 35529 | 1 | — | 0570-back-pause.js |
| keptInner | 35531 | 1 | — | 0570-back-pause.js |
| nameOk | 35533 | 1 | — | 0570-back-pause.js |
| textOk | 35534 | 1 | — | 0570-back-pause.js |
| defVarOk | 35535 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35536 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35539 | 2 | — | 0570-back-pause.js |
| backupValue | 35542 | 56 | — | 0570-back-pause.js |
| backupCheck | 35601 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35650 | 4 | — | 0570-back-pause.js |
| utf8Size | 35675 | 10 | — | 0570-back-pause.js |
| megabytes | 35685 | 1 | — | 0570-back-pause.js |
| groupedInt | 35686 | 1 | — | 0570-back-pause.js |
| backupOver | 35688 | 35 | — | 0570-back-pause.js |
| backupData | 35724 | 24 | — | 0570-back-pause.js |
| backupExport | 35748 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35785 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35799 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35817 | 13 | — | 0570-back-pause.js |
| backupArrived | 35831 | 7 | — | 0570-back-pause.js |
| backupSheet | 35839 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35869 | 1 | — | 0570-back-pause.js |
| defineEach | 35871 | 12 | — | 0570-back-pause.js |
| backupApply | 35883 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35932 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35933 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35966 | 3 | — | 0580-boot.js |
| activeSkin | 35969 | 1 | — | 0580-boot.js |
| skinFace | 35971 | 6 | — | 0580-boot.js |
| openSettingAt | 35978 | 8 | — | 0580-boot.js |
| openThemes | 35987 | 5 | — | 0580-boot.js |
| closeSkinTip | 35997 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35998 | 21 | skinTip | 0580-boot.js |
| tellBars | 36022 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36032 | 7 | — | 0580-boot.js |
| addKeyHint | 36040 | 4 | — | 0580-boot.js |
| syncKeyHints | 36044 | 6 | — | 0580-boot.js |
| fitKeyHints | 36052 | 13 | — | 0580-boot.js |
| applyTheme | 36066 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36097 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36121 | 20 | — | 0580-boot.js |
| chooseLanguage | 36144 | 5 | — | 0580-boot.js |
| langAutoLabel | 36150 | 5 | — | 0580-boot.js |
| langAutoNote | 36155 | 1 | — | 0580-boot.js |
| setLanguage | 36156 | 25 | — | 0580-boot.js |
| boot | 36205 | 28 | — | 0580-boot.js |
| startupMark | 36238 | 8 | — | 0580-boot.js |
| startEngine | 36246 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
