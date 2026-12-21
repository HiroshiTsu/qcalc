# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,921、ページの関数の一番上の関数 1,566、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22282 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30047 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29089 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23655 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22026 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5024 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26952 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25076 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15849 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33480 | 202 | settings | 0520-settings.js |
| openPlot | 13018 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21112 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24294 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31756 | 191 | tools | 0480-tools-1.js |
| openWhole | 8637 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18435 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20106 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19197 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16072 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20904 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30784 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28690 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25383 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31514 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16637 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15594 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10852 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15349 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13695 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20578 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11000 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1486 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2476 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27182 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10370 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1493 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1982 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2217 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25556 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7791 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2441 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25684 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28963 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1490 | 45 | 2 | keepLine, releaseKept |
| histSel | 1466 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1495 | 7 | 2 | liveCell, liveCellOff |
| page | 1777 | 7 | 2 | setPage, settingsChanged |
| sugData | 11878 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35549 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1466 | 4 | 2 | closeNews, showNews |
| memory | 1468 | 4 | 2 | memAdd, memOp |
| fromBand | 1496 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5001 | 3 | 2 | commit, commitWork |
| stopping | 5001 | 3 | 2 | commit, commitWork |
| skinTip | 35614 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1466 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1495 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1566 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1494 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5001 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11340 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11878 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34296 | 1 | 2 | clearHistImport, importHistory |
| S | 690 | 79 | 1 | openSettings |
| NF | 761 | 46 | 1 | applyNumFmt |
| commaMode | 761 | 36 | 1 | applyNumFmt |
| engineReady | 3044 | 11 | 1 | startEngine |
| ansNos | 1401 | 8 | 1 | setAnsNos |
| PRO | 971 | 6 | 1 | proChanged |
| keysFolded | 2026 | 6 | 1 | foldKeys |
| dualKeys | 1982 | 5 | 1 | applyDualKeys |
| histTouching | 1509 | 4 | 1 | histTouchEnd |
| rpnKeys | 1935 | 4 | 1 | buildKeypad |
| digitsSeen | 26397 | 4 | 1 | digitsMark |
| histReveal | 1499 | 3 | 1 | revealHistLine |
| pinch | 1626 | 3 | 1 | bindPinch |
| engineName | 33809 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1494 | 2 | 1 | showPreview |
| progEl | 2154 | 2 | 1 | progBand |
| previewTimer | 3044 | 2 | 1 | exprChanged |
| busyTimer | 5001 | 2 | 1 | commitWork |
| flashTimer | 5295 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 723 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 743 | 4 | — | 0050-number-format.js |
| localeFormat | 750 | 11 | — | 0050-number-format.js |
| groupLike | 768 | 14 | — | 0050-number-format.js |
| applyNumFmt | 783 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 805 | 13 | — | 0050-number-format.js |
| isDigit | 818 | 1 | — | 0050-number-format.js |
| ungroupDots | 824 | 4 | — | 0050-number-format.js |
| toInternal | 828 | 10 | — | 0050-number-format.js |
| toDisplay | 839 | 8 | — | 0050-number-format.js |
| mathSource | 850 | 13 | — | 0050-number-format.js |
| commaMath | 864 | 17 | — | 0050-number-format.js |
| decSign | 882 | 1 | — | 0050-number-format.js |
| digitSpaces | 894 | 21 | — | 0050-number-format.js |
| groupedRun | 918 | 11 | — | 0050-number-format.js |
| formatProblem | 930 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 972 | 8 | — | 0060-pro.js |
| proOffered | 980 | 1 | — | 0060-pro.js |
| hasPro | 981 | 1 | — | 0060-pro.js |
| proGate | 1052 | 6 | — | 0060-pro.js |
| maxPrecision | 1058 | 1 | — | 0060-pro.js |
| try3dLeft | 1068 | 4 | — | 0060-pro.js |
| can3d | 1072 | 1 | — | 0060-pro.js |
| may3d | 1074 | 1 | — | 0060-pro.js |
| open3dOk | 1076 | 6 | — | 0060-pro.js |
| startTry3d | 1082 | 6 | — | 0060-pro.js |
| endTry3d | 1089 | 7 | — | 0060-pro.js |
| showTry3d | 1096 | 1 | — | 0060-pro.js |
| trycadLeft | 1101 | 1 | — | 0060-pro.js |
| trycadMark | 1105 | 1 | — | 0060-pro.js |
| trycadWasOn | 1106 | 1 | — | 0060-pro.js |
| cadOk | 1107 | 12 | — | 0060-pro.js |
| endTrycad | 1119 | 6 | — | 0060-pro.js |
| left3d | 1127 | 6 | — | 0060-pro.js |
| reviewApi | 1157 | 4 | — | 0060-pro.js |
| reviewRec | 1161 | 1 | — | 0060-pro.js |
| installTime | 1169 | 6 | — | 0060-pro.js |
| reviewWhy | 1176 | 22 | — | 0060-pro.js |
| reviewMoment | 1199 | 6 | — | 0060-pro.js |
| askReview | 1205 | 6 | — | 0060-pro.js |
| reviewNote | 1211 | 1 | — | 0060-pro.js |
| noteUse | 1217 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1222 | 9 | — | 0060-pro.js |
| reviewDone | 1232 | 7 | — | 0060-pro.js |
| decimalsOnly | 1246 | 1 | — | 0060-pro.js |
| optsFor | 1247 | 4 | — | 0060-pro.js |
| addNotes | 1254 | 4 | — | 0060-pro.js |
| exactBeside | 1261 | 4 | — | 0060-pro.js |
| plainerForms | 1265 | 16 | — | 0060-pro.js |
| engineOpts | 1281 | 7 | — | 0060-pro.js |
| timeLimit | 1291 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1309 | 14 | — | 0070-history.js |
| histLineCheck | 1349 | 16 | — | 0070-history.js |
| validAnsNo | 1365 | 1 | — | 0070-history.js |
| histNoOf | 1383 | 1 | — | 0070-history.js |
| numberLines | 1386 | 6 | histNo | 0070-history.js |
| ansSkip | 1400 | 1 | — | 0070-history.js |
| setAnsNos | 1409 | 4 | ansNos | 0070-history.js |
| ansOf | 1415 | 13 | — | 0070-history.js |
| ansFollowHistory | 1430 | 12 | — | 0070-history.js |
| ansNowIndex | 1443 | 6 | — | 0070-history.js |
| saveHistoryNow | 1456 | 1 | — | 0070-history.js |
| trimHistory | 1459 | 6 | — | 0070-history.js |
| clip | 1471 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1520 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1526 | 1 | — | 0080-elements-1.js |
| histUser | 1527 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1528 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1554 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1569 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1580 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1602 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1608 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1627 | 1 | — | 0080-elements-1.js |
| pinchApply | 1630 | 9 | — | 0080-elements-1.js |
| freezeLong | 1643 | 9 | — | 0080-elements-1.js |
| thawLong | 1652 | 1 | — | 0080-elements-1.js |
| bindPinch | 1653 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1763 | 1 | — | 0080-elements-1.js |
| makeKey | 1802 | 44 | — | 0080-elements-1.js |
| bindPress | 1849 | 26 | — | 0080-elements-1.js |
| openVarPop | 1878 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1892 | 1 | — | 0080-elements-1.js |
| symPage | 1896 | 22 | — | 0080-elements-1.js |
| symFields | 1919 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1936 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1984 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2007 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2008 | 12 | — | 0080-elements-1.js |
| foldKeys | 2027 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2043 | 35 | — | 0080-elements-1.js |
| setPage | 2078 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2091 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2104 | 9 | — | 0080-elements-1.js |
| progOn | 2124 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2125 | 4 | — | 0080-elements-1.js |
| progType | 2130 | 7 | — | 0080-elements-1.js |
| progInt | 2138 | 5 | — | 0080-elements-1.js |
| progParts | 2143 | 11 | — | 0080-elements-1.js |
| progBand | 2155 | 10 | progEl | 0080-elements-1.js |
| progSave | 2165 | 1 | — | 0080-elements-1.js |
| rpnClean | 2181 | 9 | — | 0080-elements-1.js |
| rpnItem | 2191 | 8 | — | 0080-elements-1.js |
| rpnLine | 2200 | 1 | — | 0080-elements-1.js |
| rpnFill | 2202 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2209 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2216 | 1 | — | 0080-elements-1.js |
| rpnSave | 2218 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2219 | 1 | — | 0080-elements-1.js |
| rpnKey | 2223 | 7 | — | 0080-elements-1.js |
| rpnArg | 2233 | 14 | — | 0080-elements-1.js |
| rpnWork | 2250 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2260 | 1 | — | 0080-elements-1.js |
| rpnTake | 2261 | 15 | — | 0080-elements-1.js |
| rpnOp | 2276 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2301 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2312 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2323 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2329 | 7 | — | 0080-elements-1.js |
| rpnShown | 2340 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2353 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2384 | 6 | — | 0080-elements-1.js |
| progRefresh | 2391 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2396 | 37 | — | 0080-elements-1.js |
| offerUndo | 2442 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2447 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2465 | 8 | — | 0080-elements-1.js |
| tgt | 2477 | 1 | — | 0080-elements-1.js |
| targetChanged | 2478 | 1 | — | 0080-elements-1.js |
| boxSelected | 2480 | 1 | — | 0080-elements-1.js |
| insert | 2481 | 32 | — | 0080-elements-1.js |
| naturalKey | 2518 | 17 | — | 0080-elements-1.js |
| naturalMove | 2537 | 11 | — | 0080-elements-1.js |
| mlOn | 2555 | 1 | — | 0080-elements-1.js |
| mlLoad | 2556 | 10 | — | 0080-elements-1.js |
| mlSetup | 2567 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2596 | 1 | — | 0080-elements-1.js |
| mlFromField | 2599 | 12 | — | 0080-elements-1.js |
| mlChanged | 2612 | 12 | — | 0080-elements-1.js |
| mlTidy | 2627 | 5 | — | 0080-elements-1.js |
| mlWords | 2633 | 5 | — | 0080-elements-1.js |
| mlTeX | 2643 | 15 | — | 0080-elements-1.js |
| mlInsert | 2659 | 11 | — | 0080-elements-1.js |
| mlAction | 2671 | 9 | — | 0080-elements-1.js |
| action | 2680 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2770 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2888 | 14 | — | 0080-elements-1.js |
| autosize | 2902 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2924 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2931 | 15 | — | 0080-elements-1.js |
| revealX | 2946 | 15 | — | 0080-elements-1.js |
| focusExpr | 2961 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2979 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3011 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3027 | 7 | — | 0090-elements-2.js |
| normalizeField | 3034 | 7 | — | 0090-elements-2.js |
| noteField | 3051 | 9 | — | 0090-elements-2.js |
| stepField | 3060 | 13 | — | 0090-elements-2.js |
| syncTyping | 3075 | 1 | — | 0090-elements-2.js |
| exprChanged | 3076 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3097 | 1 | — | 0090-elements-2.js |
| updateMathView | 3101 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3131 | 8 | — | 0090-elements-2.js |
| mathMarks | 3142 | 9 | — | 0090-elements-2.js |
| naturalSource | 3154 | 8 | — | 0090-elements-2.js |
| revealAt | 3162 | 10 | — | 0090-elements-2.js |
| revealIn | 3173 | 5 | — | 0090-elements-2.js |
| inputNotes | 3210 | 80 | — | 0090-elements-2.js |
| withNotes | 3291 | 10 | — | 0090-elements-2.js |
| previewFor | 3303 | 25 | — | 0090-elements-2.js |
| runPreview | 3328 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3365 | 16 | — | 0090-elements-2.js |
| shownText | 3382 | 6 | — | 0090-elements-2.js |
| displayResult | 3388 | 6 | — | 0090-elements-2.js |
| copyResultText | 3396 | 5 | — | 0090-elements-2.js |
| latexOf | 3404 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3438 | 20 | — | 0090-elements-2.js |
| ungroupText | 3460 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3466 | 4 | — | 0090-elements-2.js |
| resultText | 3470 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3481 | 40 | — | 0090-elements-2.js |
| supText | 3534 | 1 | — | 0090-elements-2.js |
| topApprox | 3536 | 13 | — | 0090-elements-2.js |
| resultLines | 3550 | 7 | — | 0090-elements-2.js |
| hasUnits | 3558 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3563 | 7 | — | 0090-elements-2.js |
| numberNodes | 3573 | 41 | — | 0090-elements-2.js |
| plainInto | 3615 | 13 | — | 0090-elements-2.js |
| groupText | 3634 | 14 | — | 0090-elements-2.js |
| mathWords | 3652 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3716 | 8 | — | 0090-elements-2.js |
| mjLoad | 3730 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3750 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3787 | 7 | — | 0090-elements-2.js |
| showResult | 3794 | 20 | — | 0090-elements-2.js |
| fitLines | 3816 | 27 | — | 0090-elements-2.js |
| mathResult | 3849 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3989 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3990 | 6 | — | 0090-elements-2.js |
| endsOpen | 3997 | 1 | — | 0090-elements-2.js |
| localMessage | 3998 | 13 | — | 0090-elements-2.js |
| sayable | 4019 | 1 | — | 0090-elements-2.js |
| POLE | 4020 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4021 | 1 | — | 0090-elements-2.js |
| typedCall | 4023 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4034 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4047 | 1 | — | 0100-giac-1.js |
| casKind | 4048 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4067 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4079 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4089 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4099 | 10 | — | 0100-giac-1.js |
| casHint | 4110 | 13 | — | 0100-giac-1.js |
| casLoad | 4126 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4130 | 9 | — | 0100-giac-1.js |
| casFailText | 4141 | 1 | — | 0100-giac-1.js |
| casPlain | 4148 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4149 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4154 | 6 | — | 0100-giac-1.js |
| casSame | 4162 | 5 | — | 0100-giac-1.js |
| casNum | 4183 | 6 | — | 0100-giac-1.js |
| casClose | 4191 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4196 | 1 | — | 0100-giac-1.js |
| listOf | 4197 | 1 | — | 0100-giac-1.js |
| casCheck | 4198 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4306 | 5 | — | 0100-giac-1.js |
| casDefinite | 4316 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4368 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4400 | 23 | — | 0100-giac-1.js |
| topSplit | 4424 | 9 | — | 0100-giac-1.js |
| casAngled | 4439 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4445 | 12 | — | 0100-giac-1.js |
| casTry | 4457 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4592 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4611 | 65 | — | 0100-giac-1.js |
| topArgs | 4677 | 10 | — | 0100-giac-1.js |
| engineForm | 4691 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4692 | 77 | — | 0100-giac-1.js |
| exactAgain | 4780 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4791 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4828 | 15 | — | 0100-giac-1.js |
| quantityName | 4843 | 1 | — | 0100-giac-1.js |
| dimText | 4845 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4857 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4862 | 25 | — | 0100-giac-1.js |
| showPreview | 4895 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4907 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4908 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4909 | 36 | — | 0100-giac-1.js |
| inchHint | 4948 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4959 | 1 | — | 0100-giac-1.js |
| symbolNote | 4962 | 20 | — | 0100-giac-1.js |
| inchNote | 4982 | 11 | — | 0100-giac-1.js |
| cutMessage | 4994 | 6 | — | 0100-giac-1.js |
| commit | 5012 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5024 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5289 | 1 | — | 0100-giac-1.js |
| keptStale | 5290 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5292 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5296 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5303 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5347 | 19 | — | 0100-giac-1.js |
| releaseKept | 5368 | 31 | kept | 0100-giac-1.js |
| keptCut | 5404 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5452 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5475 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5485 | 16 | — | 0100-giac-1.js |
| definitionMade | 5501 | 27 | — | 0100-giac-1.js |
| setInput | 5528 | 8 | — | 0100-giac-1.js |
| hasAns | 5542 | 1 | — | 0110-giac-2.js |
| ansResolved | 5543 | 13 | — | 0110-giac-2.js |
| ansAgain | 5561 | 22 | ansLater | 0110-giac-2.js |
| announce | 5606 | 7 | — | 0110-giac-2.js |
| formBoxes | 5639 | 1 | — | 0110-giac-2.js |
| cfRow | 5641 | 1 | — | 0110-giac-2.js |
| cfCol | 5642 | 1 | — | 0110-giac-2.js |
| cfOp | 5643 | 1 | — | 0110-giac-2.js |
| cfBig | 5644 | 1 | — | 0110-giac-2.js |
| cfT | 5645 | 1 | — | 0110-giac-2.js |
| cfLbl | 5646 | 1 | — | 0110-giac-2.js |
| textWidth | 5746 | 1 | — | 0110-giac-2.js |
| cfTeX | 5748 | 1 | — | 0110-giac-2.js |
| renderTeX | 5749 | 4 | — | 0110-giac-2.js |
| scanBox | 5757 | 11 | — | 0110-giac-2.js |
| boxText | 5769 | 5 | — | 0110-giac-2.js |
| isName | 5774 | 1 | — | 0110-giac-2.js |
| asUnknown | 5777 | 5 | — | 0110-giac-2.js |
| formUnknown | 5785 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5787 | 9 | — | 0110-giac-2.js |
| formVar | 5797 | 5 | — | 0110-giac-2.js |
| formValue | 5802 | 10 | — | 0110-giac-2.js |
| eqNames | 5813 | 4 | — | 0110-giac-2.js |
| countEq | 5817 | 1 | — | 0110-giac-2.js |
| formProblems | 5819 | 36 | — | 0110-giac-2.js |
| formMissing | 5856 | 9 | — | 0110-giac-2.js |
| openForm | 5866 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5987 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6049 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6073 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6123 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6127 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6162 | 7 | — | 0110-giac-2.js |
| showCellPos | 6169 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6174 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6202 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6212 | 1 | — | 0110-giac-2.js |
| buildEquations | 6213 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6247 | 2 | — | 0110-giac-2.js |
| removeEquation | 6249 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6260 | 6 | — | 0110-giac-2.js |
| eqSide | 6267 | 5 | — | 0110-giac-2.js |
| solveExpr | 6272 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6286 | 4 | — | 0110-giac-2.js |
| closeForm | 6290 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6302 | 4 | — | 0110-giac-2.js |
| focusBox | 6309 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6318 | 11 | — | 0110-giac-2.js |
| formEnter | 6332 | 17 | — | 0110-giac-2.js |
| formChanged | 6349 | 63 | — | 0110-giac-2.js |
| revealResult | 6416 | 14 | — | 0110-giac-2.js |
| formInsert | 6431 | 17 | — | 0110-giac-2.js |
| formCalculate | 6448 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6481 | 8 | — | 0110-giac-2.js |
| formRestore | 6489 | 8 | — | 0110-giac-2.js |
| formRemember | 6498 | 19 | — | 0110-giac-2.js |
| keepDraft | 6520 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6525 | 5 | — | 0110-giac-2.js |
| formStep | 6531 | 14 | — | 0110-giac-2.js |
| formClear | 6545 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6556 | 23 | — | 0110-giac-2.js |
| matrixCells | 6580 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6590 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6603 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6620 | 11 | — | 0110-giac-2.js |
| pasteValue | 6633 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6641 | 10 | — | 0110-giac-2.js |
| pastedValues | 6652 | 12 | — | 0110-giac-2.js |
| pasteText | 6666 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6672 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6739 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6748 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6777 | 27 | — | 0110-giac-2.js |
| parseBlock | 6804 | 17 | — | 0110-giac-2.js |
| formPaste | 6821 | 42 | — | 0110-giac-2.js |
| splitTop | 6865 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6876 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6919 | 8 | — | 0110-giac-2.js |
| hasX | 6933 | 1 | — | 0110-giac-2.js |
| hasVar | 6934 | 1 | — | 0110-giac-2.js |
| r6 | 6935 | 1 | — | 0110-giac-2.js |
| eqVars | 6936 | 4 | — | 0110-giac-2.js |
| formGraphable | 6940 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6960 | 11 | — | 0110-giac-2.js |
| around | 6971 | 1 | — | 0110-giac-2.js |
| pairText | 6972 | 1 | — | 0110-giac-2.js |
| formGraph | 6973 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7057 | 11 | — | 0120-giac-3.js |
| plotSystem | 7069 | 15 | — | 0120-giac-3.js |
| matrixRows | 7095 | 15 | — | 0120-giac-3.js |
| graphRoute | 7110 | 32 | — | 0120-giac-3.js |
| graphOf | 7142 | 23 | — | 0120-giac-3.js |
| graphLabel | 7166 | 2 | — | 0120-giac-3.js |
| plottable | 7173 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7182 | 1 | — | 0120-giac-3.js |
| beforeClose | 7184 | 4 | — | 0120-giac-3.js |
| selectBox | 7190 | 17 | — | 0120-giac-3.js |
| firstPart | 7209 | 5 | — | 0120-giac-3.js |
| referenceParts | 7227 | 1 | — | 0120-giac-3.js |
| referenceText | 7228 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7229 | 1 | — | 0120-giac-3.js |
| lineRefs | 7231 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7232 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7254 | 16 | — | 0120-giac-3.js |
| rowValue | 7275 | 7 | — | 0120-giac-3.js |
| insertText | 7285 | 7 | — | 0120-giac-3.js |
| wrapValue | 7292 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7306 | 7 | — | 0120-giac-3.js |
| roundHowText | 7314 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7320 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7345 | 4 | — | 0120-giac-3.js |
| halfUlp | 7350 | 5 | — | 0120-giac-3.js |
| keptValue | 7362 | 7 | — | 0120-giac-3.js |
| applyUnc | 7371 | 10 | — | 0120-giac-3.js |
| settlePM | 7385 | 1 | — | 0120-giac-3.js |
| settleUnc | 7390 | 21 | — | 0120-giac-3.js |
| pmRight | 7429 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7430 | 1 | — | 0120-giac-3.js |
| lossKind | 7431 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7446 | 1 | — | 0120-giac-3.js |
| lossFound | 7449 | 17 | — | 0120-giac-3.js |
| settleLoss | 7468 | 31 | — | 0120-giac-3.js |
| lossPreview | 7501 | 6 | — | 0120-giac-3.js |
| decParts | 7509 | 6 | — | 0120-giac-3.js |
| sigDigits | 7516 | 1 | — | 0120-giac-3.js |
| roundSig | 7518 | 12 | — | 0120-giac-3.js |
| decAgree | 7531 | 7 | — | 0120-giac-3.js |
| curPrecision | 7539 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7543 | 1 | — | 0120-giac-3.js |
| ansBack | 7559 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7578 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7581 | 1 | — | 0120-giac-3.js |
| bigTried | 7582 | 1 | — | 0120-giac-3.js |
| hpGet | 7583 | 1 | — | 0120-giac-3.js |
| selUnc | 7587 | 5 | — | 0120-giac-3.js |
| lineUsable | 7593 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7595 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7599 | 5 | — | 0120-giac-3.js |
| refApprox | 7605 | 10 | — | 0120-giac-3.js |
| refineRefs | 7619 | 30 | — | 0120-giac-3.js |
| lineAgain | 7654 | 1 | — | 0120-giac-3.js |
| bigExact | 7655 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7697 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7709 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7715 | 4 | — | 0120-giac-3.js |
| insertResult | 7720 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7758 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7767 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7769 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7775 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7776 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7784 | 1 | — | 0120-giac-3.js |
| renderHistory | 7792 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7831 | 4 | — | 0120-giac-3.js |
| drawOlder | 7835 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7850 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7854 | 12 | — | 0120-giac-3.js |
| historyItem | 7867 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7930 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7956 | 16 | — | 0120-giac-3.js |
| oneItems | 7977 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7978 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7979 | 11 | — | 0120-giac-3.js |
| oneLines | 7990 | 14 | — | 0120-giac-3.js |
| edgeFade | 8006 | 6 | — | 0120-giac-3.js |
| fadeSel | 8016 | 1 | — | 0120-giac-3.js |
| fadesIn | 8017 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8030 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8039 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8065 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8116 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8117 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8125 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8159 | 89 | — | 0120-giac-3.js |
| functionOfX | 8251 | 8 | — | 0120-giac-3.js |
| outerParens | 8260 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8279 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8338 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8348 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8358 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8371 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8375 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8387 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8398 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8401 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8421 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8427 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8428 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8435 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8462 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8482 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8595 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8637 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8826 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8891 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8923 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8943 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10055 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10067 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10090 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10093 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10097 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10114 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10115 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10127 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10138 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10200 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10239 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10354 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10396 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10403 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10404 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10417 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10418 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10419 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10425 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10451 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10459 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10525 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10567 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10576 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10585 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10594 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10604 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10618 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10634 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10639 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10651 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10652 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10653 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10655 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10659 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10662 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10673 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10674 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10691 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10706 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10707 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10709 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10744 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10760 | 16 | — | 0150-a-line-of-the.js |
| isAnsNow | 10779 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10780 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10791 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10804 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10838 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10852 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10992 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11001 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11019 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11028 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11049 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11055 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11076 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11082 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11092 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11107 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11139 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11144 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11183 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11202 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11246 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11313 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11321 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11341 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11346 | 14 | — | 0160-examples.js |
| runStarter | 11360 | 6 | nextOpts | 0160-examples.js |
| useExample | 11508 | 5 | — | 0160-examples.js |
| openExamples | 11513 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11547 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11582 | 7 | — | 0170-catalogs.js |
| catName | 11626 | 1 | — | 0170-catalogs.js |
| openCatalog | 11745 | 73 | — | 0170-catalogs.js |
| catalogRow | 11818 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11851 | 11 | — | 0170-catalogs.js |
| useItem | 11862 | 5 | — | 0170-catalogs.js |
| unitText | 11904 | 5 | — | 0170-catalogs.js |
| loadSugData | 11909 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11916 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11944 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11960 | 15 | — | 0170-catalogs.js |
| unitsIn | 11977 | 14 | — | 0170-catalogs.js |
| unitNote | 11991 | 1 | — | 0170-catalogs.js |
| conversionChips | 11993 | 13 | — | 0170-catalogs.js |
| nameChips | 12008 | 40 | — | 0170-catalogs.js |
| unitCategory | 12049 | 4 | — | 0170-catalogs.js |
| showSuggest | 12053 | 11 | — | 0170-catalogs.js |
| applySuggest | 12065 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12086 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12126 | 62 | — | 0170-catalogs.js |
| argContext | 12193 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12211 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12246 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12274 | 1 | — | 0180-plot.js |
| topParts | 12276 | 12 | — | 0180-plot.js |
| topEquals | 12289 | 9 | — | 0180-plot.js |
| lineItems | 12301 | 28 | — | 0180-plot.js |
| equal2dKey | 12333 | 1 | — | 0180-plot.js |
| equal2dFor | 12334 | 9 | — | 0180-plot.js |
| plotItems | 12343 | 7 | — | 0180-plot.js |
| itemDefines | 12353 | 1 | — | 0180-plot.js |
| boxKind | 12367 | 1 | — | 0180-plot.js |
| tRange | 12369 | 1 | — | 0180-plot.js |
| sampleCurve | 12371 | 27 | — | 0180-plot.js |
| marchCells | 12400 | 48 | — | 0180-plot.js |
| gridAxis | 12448 | 1 | — | 0180-plot.js |
| computeImplicit | 12450 | 50 | — | 0180-plot.js |
| implicitWindow | 12501 | 8 | — | 0180-plot.js |
| shownExpr | 12512 | 1 | — | 0180-plot.js |
| setItems | 12513 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12553 | 1 | — | 0190-sliders.js |
| sliderLetters | 12555 | 13 | — | 0190-sliders.js |
| withSliders | 12569 | 4 | — | 0190-sliders.js |
| sliderOf | 12576 | 9 | — | 0190-sliders.js |
| sliderSet | 12585 | 5 | — | 0190-sliders.js |
| sliderNum | 12591 | 5 | — | 0190-sliders.js |
| sliderValues | 12596 | 5 | — | 0190-sliders.js |
| sliderShown | 12601 | 1 | — | 0190-sliders.js |
| sliderBox | 12604 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12730 | 22 | — | 0190-sliders.js |
| sliderGif | 12754 | 39 | — | 0190-sliders.js |
| frameWithBand | 12794 | 12 | — | 0190-sliders.js |
| closedCurve | 12808 | 6 | — | 0190-sliders.js |
| selfCrossings | 12820 | 35 | — | 0190-sliders.js |
| crossesItself | 12855 | 38 | — | 0190-sliders.js |
| overlapShare | 12896 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12932 | 1 | — | 0190-sliders.js |
| curveValue | 12933 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12947 | 23 | — | 0190-sliders.js |
| computeCurves | 12970 | 9 | — | 0190-sliders.js |
| curvesBox | 12980 | 8 | — | 0190-sliders.js |
| drawCurves | 12988 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13008 | 10 | — | 0190-sliders.js |
| openPlot | 13018 | 197 | — | 0190-sliders.js |
| openPlotWith | 13223 | 30 | — | 0190-sliders.js |
| askEngine | 13259 | 4 | — | 0190-sliders.js |
| numValue | 13267 | 4 | — | 0190-sliders.js |
| exactText | 13272 | 4 | — | 0190-sliders.js |
| applyPending | 13277 | 45 | — | 0190-sliders.js |
| compute | 13322 | 92 | — | 0190-sliders.js |
| autoView | 13414 | 50 | — | 0190-sliders.js |
| ctlRoom | 13465 | 4 | — | 0190-sliders.js |
| withoutRoom | 13470 | 5 | — | 0190-sliders.js |
| gifRoom | 13476 | 5 | — | 0190-sliders.js |
| niceStep | 13481 | 6 | — | 0190-sliders.js |
| engineNum | 13488 | 3 | — | 0190-sliders.js |
| fmt | 13492 | 7 | — | 0190-sliders.js |
| gridValues | 13501 | 8 | — | 0190-sliders.js |
| viewOk | 13510 | 4 | — | 0190-sliders.js |
| draw | 13514 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13625 | 27 | — | 0190-sliders.js |
| shortValue | 13654 | 10 | — | 0190-sliders.js |
| zoom | 13664 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13695 | 134 | — | 0190-sliders.js |
| showPoint | 13829 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13855 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13904 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13905 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13910 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13926 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13930 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13931 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13946 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13973 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13983 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14004 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14056 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14060 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14061 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14063 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14072 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14083 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14094 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14105 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14129 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14142 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14163 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14170 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14177 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14196 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14214 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14216 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14229 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14256 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14258 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14263 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14276 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14284 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14286 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14305 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14328 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14334 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14341 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14360 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14386 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14398 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14411 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14418 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14419 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14421 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14422 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14428 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14445 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14472 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14540 | 56 | — | 0230-area.js |
| syncAreaBox | 14597 | 8 | — | 0230-area.js |
| setAreaOpen | 14607 | 11 | — | 0230-area.js |
| revToggled | 14620 | 11 | — | 0230-area.js |
| revFailed | 14639 | 6 | — | 0230-area.js |
| revLit | 14645 | 1 | — | 0230-area.js |
| revTo3d | 14646 | 25 | — | 0230-area.js |
| revHint | 14673 | 5 | — | 0230-area.js |
| revReady | 14680 | 7 | — | 0230-area.js |
| buildShapes | 14691 | 27 | — | 0230-area.js |
| buildShapes2d | 14718 | 1 | — | 0230-area.js |
| drawShape2d | 14721 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14732 | 19 | — | 0230-area.js |
| areaG | 14751 | 1 | — | 0230-area.js |
| areaTyped | 14755 | 1 | — | 0230-area.js |
| areaPairChanged | 14756 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14823 | 16 | — | 0230-area.js |
| findCrossings | 14841 | 32 | — | 0230-area.js |
| niceNumber | 14875 | 14 | — | 0230-area.js |
| short | 14889 | 1 | — | 0230-area.js |
| numberPart | 14891 | 4 | — | 0230-area.js |
| splitRoots | 14896 | 8 | — | 0230-area.js |
| computeArea | 14907 | 10 | — | 0230-area.js |
| areaKey | 14918 | 4 | — | 0230-area.js |
| showAreaMode | 14922 | 7 | — | 0230-area.js |
| setAreaMode | 14929 | 11 | — | 0230-area.js |
| revealArea | 14941 | 9 | — | 0230-area.js |
| computeAreaOnly | 14951 | 72 | — | 0230-area.js |
| numberPartVec | 15023 | 1 | — | 0230-area.js |
| seriesY | 15026 | 11 | — | 0230-area.js |
| drawArea | 15037 | 88 | — | 0230-area.js |
| fmtK | 15126 | 5 | — | 0230-area.js |
| revState | 15132 | 4 | — | 0230-area.js |
| revUndoable | 15136 | 12 | — | 0230-area.js |
| revRestore | 15148 | 7 | — | 0230-area.js |
| revOpen | 15156 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15175 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15176 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15178 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15183 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15193 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15196 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15209 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15243 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15250 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15258 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15278 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15288 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15292 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15347 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15349 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15487 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15514 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15594 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15738 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15770 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15783 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15799 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15800 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15802 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15814 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15827 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15834 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15838 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15849 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16055 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16072 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16238 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16256 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16259 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16283 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16303 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16310 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16335 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16348 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16414 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16528 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16563 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16576 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16606 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16628 | 1 | — | 0260-volume.js |
| shapeTo3d | 16630 | 7 | — | 0260-volume.js |
| buildVolume3d | 16637 | 143 | — | 0260-volume.js |
| volumeAuto | 16782 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16794 | 6 | — | 0260-volume.js |
| drawSphere | 16802 | 25 | — | 0260-volume.js |
| clearVolume | 16828 | 8 | — | 0260-volume.js |
| setVolumeShade | 16838 | 15 | — | 0260-volume.js |
| solidNow | 16861 | 7 | — | 0260-volume.js |
| showSolidValues | 16868 | 17 | — | 0260-volume.js |
| solidRefresh | 16886 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16891 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16898 | 30 | — | 0260-volume.js |
| volumeSetup | 16929 | 10 | — | 0260-volume.js |
| realRegion | 16949 | 9 | — | 0260-volume.js |
| findRealRegion | 16958 | 58 | — | 0260-volume.js |
| signChanges | 17017 | 9 | — | 0260-volume.js |
| polar | 17026 | 1 | — | 0260-volume.js |
| regionExpr | 17029 | 6 | — | 0260-volume.js |
| regionNumeric | 17037 | 10 | — | 0260-volume.js |
| regionDigits | 17048 | 1 | — | 0260-volume.js |
| regionExact | 17054 | 1 | — | 0260-volume.js |
| regionIntegral | 17057 | 9 | — | 0260-volume.js |
| aboutValue | 17067 | 1 | — | 0260-volume.js |
| computeVolume | 17070 | 32 | — | 0260-volume.js |
| encOffer | 17105 | 9 | — | 0260-volume.js |
| computeSurface | 17116 | 64 | — | 0260-volume.js |
| encD | 17203 | 1 | — | 0260-volume.js |
| encGrid | 17205 | 5 | — | 0260-volume.js |
| encParts | 17211 | 22 | — | 0260-volume.js |
| encEdge | 17235 | 14 | — | 0260-volume.js |
| nearSimples | 17250 | 12 | — | 0260-volume.js |
| nearSimple | 17262 | 1 | — | 0260-volume.js |
| shiftSq | 17264 | 1 | — | 0260-volume.js |
| encValues | 17266 | 1 | — | 0260-volume.js |
| encRound | 17268 | 39 | — | 0260-volume.js |
| encRect | 17309 | 33 | — | 0260-volume.js |
| encSum | 17344 | 28 | — | 0260-volume.js |
| encNumeric | 17374 | 6 | — | 0260-volume.js |
| encText | 17381 | 12 | — | 0260-volume.js |
| encExpr | 17395 | 13 | — | 0260-volume.js |
| encIntegral | 17410 | 20 | — | 0260-volume.js |
| encRegion | 17433 | 34 | — | 0260-volume.js |
| computeEnclosed | 17468 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17558 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17559 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17573 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17590 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17592 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17691 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17763 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17780 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17780 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17782 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17789 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17804 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17812 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17818 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17852 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17862 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17874 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17958 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17964 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17982 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18055 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18057 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18066 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18091 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18122 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18188 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18208 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18221 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18232 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18233 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18239 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18289 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18290 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18296 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18320 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18329 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18360 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18367 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18370 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18377 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18395 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18399 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18422 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18429 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18434 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18435 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18615 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18628 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18678 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18686 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18702 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18736 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18754 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18755 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18762 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18768 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18780 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18785 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18800 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18819 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18840 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18890 | 10 | — | 0290-3d-plot-1.js |
| labText | 18901 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18904 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18905 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18916 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18931 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18936 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18955 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18970 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18999 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19001 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19003 | 1 | — | 0290-3d-plot-1.js |
| digits | 19005 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19015 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19019 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19026 | 29 | — | 0290-3d-plot-1.js |
| digText | 19056 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19065 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19067 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19069 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19073 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19085 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19165 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19174 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19190 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19197 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19366 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19393 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19422 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19443 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19455 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19468 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19481 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19541 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19544 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19573 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19651 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19682 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19724 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19770 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19777 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19783 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19792 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19797 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19803 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19804 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19805 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19809 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19810 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19811 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19819 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19871 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19895 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19952 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19982 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20013 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20037 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20044 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20099 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20106 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20317 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20336 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20379 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20382 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20383 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20385 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20389 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20395 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20510 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20558 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20578 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20713 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20726 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20783 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20904 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21069 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21112 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21312 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21333 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21335 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21346 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21365 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21396 | 1 | — | 0310-3d-plot-3.js |
| pp | 21398 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21401 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21408 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21418 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21425 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21463 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21503 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21511 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21518 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21548 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21550 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21557 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21574 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21588 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21663 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21778 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21848 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21877 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21930 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21955 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22014 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22026 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22278 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22282 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23065 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23078 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23099 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23130 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23350 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23351 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23353 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23362 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23363 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23365 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23368 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23369 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23375 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23386 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23387 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23400 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23433 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23445 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23465 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23488 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23512 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23533 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23548 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23568 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23593 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23603 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23626 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23655 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24179 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24185 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24187 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24206 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24264 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24268 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24274 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24282 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24294 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24496 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24499 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24502 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24503 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24504 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24530 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24537 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24549 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24558 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24578 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24601 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24607 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24611 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24630 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24668 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24712 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24746 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24748 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24749 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24755 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24757 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24769 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24782 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24794 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24805 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24824 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24837 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24859 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24866 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24878 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24883 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24928 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24956 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24971 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25008 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25076 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25287 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25312 | 14 | — | 0380-user-definitions.js |
| noteNames | 25327 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25343 | 26 | — | 0380-user-definitions.js |
| renameDef | 25373 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25382 | 1 | — | 0380-user-definitions.js |
| openDefs | 25383 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25530 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25538 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25557 | 9 | — | 0390-exchange-rates.js |
| openRates | 25566 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25600 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25610 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25611 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25620 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25631 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25641 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25685 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25705 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25716 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25729 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25742 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25743 | 28 | — | 0400-history-search-selection.js |
| selKey | 25776 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25777 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25801 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25826 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25834 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25862 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25870 | 12 | — | 0400-history-search-selection.js |
| selMore | 25882 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 25955 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25960 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25972 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 25973 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25989 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25998 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26023 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26048 | 12 | — | 0410-memory-keys.js |
| showMemory | 26060 | 6 | — | 0410-memory-keys.js |
| memOp | 26072 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26089 | 3 | — | 0410-memory-keys.js |
| memAdd | 26092 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26142 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26159 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26169 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26175 | 5 | — | 0420-what-is-new.js |
| closeNews | 26182 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26183 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26228 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26251 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26252 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26255 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26266 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26268 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26297 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26307 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26312 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26321 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26371 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26373 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26389 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26398 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26407 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26425 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26447 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26465 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26474 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26491 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26494 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26500 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26509 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26519 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26530 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26553 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26574 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26575 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26589 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26595 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26601 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26616 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26720 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26727 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26755 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26761 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26770 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26777 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26786 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26791 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26796 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26797 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26798 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26807 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26812 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26823 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26830 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26854 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26857 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26874 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26905 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26912 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26915 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26918 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26922 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26933 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26952 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27167 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27185 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27187 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27195 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27198 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27207 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27214 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27221 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27249 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27250 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27254 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27266 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27280 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27342 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27375 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27464 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27477 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27510 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27573 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27575 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27611 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27618 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27620 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27621 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27623 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27623 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27624 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27626 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27628 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27629 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27632 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27636 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27636 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27638 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27639 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27640 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27642 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27644 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27657 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27663 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27666 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27667 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27671 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27732 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27742 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27752 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27855 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27930 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27980 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28053 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28093 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28098 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28104 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28162 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28171 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28192 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28193 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28195 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28198 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28199 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28245 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28264 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28270 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28276 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28322 | 1 | — | 0450-conversion.js |
| fuelFrom | 28323 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28326 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28345 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28347 | 5 | — | 0460-statistics-1.js |
| statNum | 28353 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28368 | 5 | — | 0460-statistics-1.js |
| statVal | 28377 | 4 | — | 0460-statistics-1.js |
| statPlain | 28389 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28400 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28412 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28424 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28437 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28444 | 4 | — | 0460-statistics-1.js |
| statMedian | 28454 | 1 | — | 0460-statistics-1.js |
| statSum | 28458 | 5 | — | 0460-statistics-1.js |
| statOne | 28464 | 17 | — | 0460-statistics-1.js |
| allSame | 28484 | 1 | — | 0460-statistics-1.js |
| statLine | 28487 | 17 | — | 0460-statistics-1.js |
| statR2 | 28506 | 10 | — | 0460-statistics-1.js |
| statModels | 28517 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28636 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28646 | 14 | — | 0460-statistics-1.js |
| slipKey | 28688 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28690 | 155 | — | 0460-statistics-1.js |
| importDecode | 28860 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28877 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28898 | 7 | — | 0460-statistics-1.js |
| importParse | 28906 | 33 | — | 0460-statistics-1.js |
| importFailText | 28939 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28950 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28965 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29040 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29064 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29070 | 2 | — | 0460-statistics-1.js |
| noteWord | 29073 | 1 | — | 0460-statistics-1.js |
| noteUses | 29075 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29089 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29752 | 9 | — | 0460-statistics-1.js |
| DISTS | 29762 | 7 | — | 0460-statistics-1.js |
| distCheck | 29771 | 7 | — | 0460-statistics-1.js |
| distPdf | 29779 | 14 | — | 0460-statistics-1.js |
| distMoments | 29814 | 7 | — | 0470-statistics-2.js |
| distRange | 29821 | 8 | — | 0470-statistics-2.js |
| distExpr | 29835 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29852 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29895 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29923 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29939 | 8 | — | 0470-statistics-2.js |
| tickNum | 29947 | 1 | — | 0470-statistics-2.js |
| binStep | 29951 | 10 | — | 0470-statistics-2.js |
| statPoly | 29962 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29983 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29985 | 1 | — | 0470-statistics-2.js |
| statsNow | 29991 | 1 | — | 0470-statistics-2.js |
| statsWith | 29998 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30010 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30033 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30047 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30784 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31149 | 1 | — | 0480-tools-1.js |
| toolMatches | 31150 | 6 | — | 0480-tools-1.js |
| toolTexts | 31161 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31174 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31183 | 4 | — | 0480-tools-1.js |
| toolMoment | 31192 | 1 | — | 0480-tools-1.js |
| toolCopy | 31193 | 1 | — | 0480-tools-1.js |
| toolKeep | 31194 | 1 | — | 0480-tools-1.js |
| toolMemo | 31196 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31197 | 1 | — | 0480-tools-1.js |
| itApi | 31198 | 8 | — | 0480-tools-1.js |
| loadCAD | 31207 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31213 | 4 | — | 0480-tools-1.js |
| cadApi | 31217 | 12 | — | 0480-tools-1.js |
| openCAD | 31229 | 4 | — | 0480-tools-1.js |
| pickCad | 31235 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31260 | 8 | — | 0480-tools-1.js |
| cadArrived | 31268 | 26 | — | 0480-tools-1.js |
| loadAR | 31295 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31298 | 4 | — | 0480-tools-1.js |
| arApi | 31304 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31311 | 3 | — | 0480-tools-1.js |
| loadTech | 31317 | 4 | — | 0480-tools-1.js |
| jsonOf | 31321 | 1 | — | 0480-tools-1.js |
| techApi | 31322 | 23 | — | 0480-tools-1.js |
| openTech | 31345 | 3 | — | 0480-tools-1.js |
| addToolLine | 31350 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31363 | 1 | — | 0480-tools-1.js |
| itKindOf | 31368 | 15 | — | 0480-tools-1.js |
| itWork | 31383 | 4 | — | 0480-tools-1.js |
| itPreview | 31388 | 8 | — | 0480-tools-1.js |
| itCommit | 31397 | 8 | — | 0480-tools-1.js |
| updateItBand | 31408 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31424 | 3 | — | 0480-tools-1.js |
| useTool | 31427 | 11 | — | 0480-tools-1.js |
| toolRow | 31438 | 5 | — | 0480-tools-1.js |
| openTools | 31443 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31486 | 2 | — | 0480-tools-1.js |
| PV | 31489 | 23 | — | 0480-tools-1.js |
| PHYS | 31514 | 144 | — | 0480-tools-1.js |
| sigDigits | 31659 | 8 | — | 0480-tools-1.js |
| sigRound | 31669 | 13 | — | 0480-tools-1.js |
| unitShow | 31683 | 1 | — | 0480-tools-1.js |
| supNum | 31684 | 1 | — | 0480-tools-1.js |
| unitDim | 31687 | 8 | — | 0480-tools-1.js |
| physValue | 31697 | 11 | — | 0480-tools-1.js |
| physParse | 31709 | 6 | — | 0480-tools-1.js |
| physSolve | 31716 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31756 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31955 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31956 | 1 | — | 0480-tools-1.js |
| prRng | 31959 | 5 | — | 0480-tools-1.js |
| prGcd | 31964 | 1 | — | 0480-tools-1.js |
| prQ | 31965 | 1 | — | 0480-tools-1.js |
| prQtext | 31966 | 1 | — | 0480-tools-1.js |
| prPoly | 31969 | 9 | — | 0480-tools-1.js |
| prMake | 31979 | 75 | — | 0480-tools-1.js |
| prSteps | 32055 | 1 | — | 0480-tools-1.js |
| prAsk | 32056 | 6 | — | 0480-tools-1.js |
| prAnswer | 32063 | 8 | — | 0480-tools-1.js |
| prParts | 32072 | 7 | — | 0480-tools-1.js |
| prJudge | 32080 | 23 | — | 0480-tools-1.js |
| prHint | 32104 | 11 | — | 0480-tools-1.js |
| prRedo | 32115 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32116 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32117 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32121 | 2 | — | 0480-tools-1.js |
| prIsIT | 32123 | 1 | — | 0480-tools-1.js |
| prSub | 32124 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32125 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32126 | 76 | — | 0480-tools-1.js |
| prAskIT | 32202 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32228 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32240 | 18 | — | 0480-tools-1.js |
| prHintIT | 32259 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32287 | 32 | — | 0480-tools-1.js |
| itGoName | 32435 | 6 | — | 0490-tools-2.js |
| itGo | 32441 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32446 | 23 | — | 0490-tools-2.js |
| openITIndex | 32469 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32483 | 13 | — | 0490-tools-2.js |
| prPrint | 32496 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32506 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32616 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32700 | 1 | — | 0490-tools-2.js |
| cardOf | 32709 | 1 | — | 0490-tools-2.js |
| levelName | 32710 | 1 | — | 0490-tools-2.js |
| openLearn | 32711 | 30 | — | 0490-tools-2.js |
| cardGraph | 32742 | 34 | — | 0490-tools-2.js |
| cardExample | 32779 | 18 | — | 0490-tools-2.js |
| cardSection | 32797 | 1 | — | 0490-tools-2.js |
| symLearned | 32814 | 1 | — | 0490-tools-2.js |
| symDictInto | 32815 | 26 | — | 0490-tools-2.js |
| symExample | 32843 | 5 | — | 0490-tools-2.js |
| symSlider | 32849 | 25 | — | 0490-tools-2.js |
| openSymCard | 32875 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32902 | 33 | — | 0490-tools-2.js |
| openCard | 32936 | 34 | — | 0490-tools-2.js |
| autoArgs | 32971 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32981 | 27 | — | 0490-tools-2.js |
| keyWhere | 33012 | 8 | — | 0490-tools-2.js |
| howShown | 33020 | 1 | — | 0490-tools-2.js |
| howGo | 33021 | 1 | — | 0490-tools-2.js |
| howRow | 33022 | 9 | — | 0490-tools-2.js |
| cardForLine | 33032 | 24 | — | 0490-tools-2.js |
| cardKeys | 33057 | 1 | — | 0490-tools-2.js |
| cardHow | 33062 | 7 | — | 0490-tools-2.js |
| lsE | 33070 | 1 | — | 0490-tools-2.js |
| lsS | 33071 | 1 | — | 0490-tools-2.js |
| lessonFill | 33082 | 10 | — | 0490-tools-2.js |
| prHow | 33093 | 1 | — | 0490-tools-2.js |
| unitSheet | 33096 | 10 | — | 0490-tools-2.js |
| newestLine | 33109 | 1 | — | 0490-tools-2.js |
| openToolId | 33110 | 1 | — | 0490-tools-2.js |
| open3dTry | 33111 | 7 | — | 0490-tools-2.js |
| needLine | 33118 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33119 | 36 | — | 0490-tools-2.js |
| openAppCard | 33155 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33174 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33179 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33187 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33199 | 8 | — | 0500-lists.js |
| openLists | 33207 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33217 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33276 | 2 | — | 0510-result-actions.js |
| copyActs | 33278 | 1 | — | 0510-result-actions.js |
| valueSheet | 33279 | 6 | — | 0510-result-actions.js |
| resultSheet | 33287 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33301 | 7 | — | 0510-result-actions.js |
| keepResult | 33313 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33480 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33682 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33718 | 10 | — | 0520-settings.js |
| fitBar | 33734 | 8 | — | 0520-settings.js |
| fitEntry | 33752 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33768 | 10 | — | 0520-settings.js |
| precisionSheet | 33779 | 14 | — | 0520-settings.js |
| cycle | 33793 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33819 | 5 | — | 0530-about.js |
| shareApp | 33825 | 6 | — | 0530-about.js |
| sendFeedback | 33833 | 9 | — | 0530-about.js |
| openAbout | 33842 | 51 | — | 0530-about.js |
| loadLicenses | 33894 | 10 | — | 0530-about.js |
| openLicenses | 33904 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33934 | 1 | — | 0540-pro.js |
| proPrompt | 33940 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33977 | 5 | — | 0540-pro.js |
| openTerms | 33985 | 1 | — | 0540-pro.js |
| cautionLine | 33991 | 4 | — | 0540-pro.js |
| joinSentences | 33996 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34001 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34013 | 1 | — | 0540-pro.js |
| PRO_LINE | 34015 | 24 | — | 0540-pro.js |
| PRO_INFO | 34040 | 32 | — | 0540-pro.js |
| proFeatures | 34076 | 7 | — | 0540-pro.js |
| proIco | 34106 | 6 | — | 0540-pro.js |
| freeFeatures | 34113 | 6 | — | 0540-pro.js |
| openPro | 34119 | 7 | — | 0540-pro.js |
| proStrip | 34130 | 18 | — | 0540-pro.js |
| fillPro | 34148 | 78 | — | 0540-pro.js |
| buyPro | 34226 | 4 | — | 0540-pro.js |
| restorePro | 34230 | 5 | — | 0540-pro.js |
| proChanged | 34236 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34252 | 30 | — | 0550-export.js |
| plainNumber | 34287 | 4 | — | 0550-export.js |
| clearHistImport | 34299 | 4 | histImport | 0550-export.js |
| importHistory | 34303 | 6 | histImport | 0550-export.js |
| csvContext | 34324 | 6 | — | 0550-export.js |
| readContext | 34330 | 13 | — | 0550-export.js |
| mapSnapshot | 34343 | 1 | — | 0550-export.js |
| fitFormOk | 34348 | 1 | — | 0550-export.js |
| histArith | 34354 | 28 | — | 0550-export.js |
| histValueOk | 34382 | 1 | — | 0550-export.js |
| histDec | 34390 | 1 | — | 0550-export.js |
| histKindCell | 34398 | 1 | — | 0550-export.js |
| histValueCell | 34405 | 1 | — | 0550-export.js |
| histSolFits | 34408 | 9 | — | 0550-export.js |
| histValueFits | 34420 | 21 | — | 0550-export.js |
| histToolFromFile | 34445 | 15 | — | 0550-export.js |
| histKeyExpr | 34461 | 1 | — | 0550-export.js |
| histFromComma | 34463 | 7 | — | 0550-export.js |
| histFromFile | 34474 | 6 | — | 0550-export.js |
| histExprFromFile | 34483 | 4 | — | 0550-export.js |
| histMinute | 34489 | 1 | — | 0550-export.js |
| histFileSame | 34502 | 23 | — | 0550-export.js |
| histAnswerKey | 34528 | 6 | — | 0550-export.js |
| histSameLine | 34537 | 2 | — | 0550-export.js |
| renumberRead | 34543 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34558 | 6 | — | 0550-export.js |
| parseHistoryFile | 34565 | 91 | — | 0550-export.js |
| histCsvKey | 34681 | 1 | — | 0550-export.js |
| readHistoryFile | 34690 | 85 | histPinned | 0550-export.js |
| historyFileText | 34779 | 1 | — | 0550-export.js |
| exportHistory | 34782 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34813 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34818 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34826 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34836 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34842 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34851 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34869 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34899 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34922 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34929 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34964 | 7 | — | 0570-back-pause.js |
| resetKeys | 34975 | 5 | — | 0570-back-pause.js |
| resetSheet | 34980 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35005 | 12 | — | 0570-back-pause.js |
| undoReady | 35019 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35023 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35025 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35028 | 7 | — | 0570-back-pause.js |
| resetAll | 35035 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35065 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35071 | 10 | — | 0570-back-pause.js |
| resetUndo | 35081 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35141 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35150 | 4 | — | 0570-back-pause.js |
| plainObj | 35154 | 1 | — | 0570-back-pause.js |
| keptInner | 35156 | 1 | — | 0570-back-pause.js |
| nameOk | 35158 | 1 | — | 0570-back-pause.js |
| textOk | 35159 | 1 | — | 0570-back-pause.js |
| defVarOk | 35160 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35161 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35164 | 2 | — | 0570-back-pause.js |
| backupValue | 35167 | 53 | — | 0570-back-pause.js |
| backupCheck | 35223 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35272 | 4 | — | 0570-back-pause.js |
| utf8Size | 35297 | 10 | — | 0570-back-pause.js |
| megabytes | 35307 | 1 | — | 0570-back-pause.js |
| groupedInt | 35308 | 1 | — | 0570-back-pause.js |
| backupOver | 35310 | 35 | — | 0570-back-pause.js |
| backupData | 35346 | 23 | — | 0570-back-pause.js |
| backupExport | 35369 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35406 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35420 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35438 | 13 | — | 0570-back-pause.js |
| backupArrived | 35452 | 7 | — | 0570-back-pause.js |
| backupSheet | 35460 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35490 | 12 | — | 0570-back-pause.js |
| backupApply | 35502 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35550 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35551 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35584 | 3 | — | 0580-boot.js |
| activeSkin | 35587 | 1 | — | 0580-boot.js |
| skinFace | 35589 | 6 | — | 0580-boot.js |
| openSettingAt | 35596 | 8 | — | 0580-boot.js |
| openThemes | 35605 | 5 | — | 0580-boot.js |
| closeSkinTip | 35615 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35616 | 21 | skinTip | 0580-boot.js |
| tellBars | 35640 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35650 | 7 | — | 0580-boot.js |
| addKeyHint | 35658 | 4 | — | 0580-boot.js |
| syncKeyHints | 35662 | 6 | — | 0580-boot.js |
| fitKeyHints | 35670 | 13 | — | 0580-boot.js |
| applyTheme | 35684 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35715 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35739 | 20 | — | 0580-boot.js |
| chooseLanguage | 35762 | 5 | — | 0580-boot.js |
| langAutoLabel | 35768 | 5 | — | 0580-boot.js |
| langAutoNote | 35773 | 1 | — | 0580-boot.js |
| setLanguage | 35774 | 25 | — | 0580-boot.js |
| boot | 35823 | 28 | — | 0580-boot.js |
| startupMark | 35856 | 8 | — | 0580-boot.js |
| startEngine | 35864 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
