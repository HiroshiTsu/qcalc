# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,918、ページの関数の一番上の関数 1,565、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22279 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30044 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29086 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23652 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22023 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5024 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26949 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25073 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15846 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33477 | 202 | settings | 0520-settings.js |
| openPlot | 13015 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21109 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24291 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31753 | 191 | tools | 0480-tools-1.js |
| openWhole | 8636 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18432 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20103 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19194 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16069 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20901 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30781 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28687 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25380 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31511 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16634 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15591 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10849 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15346 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13692 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20575 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10997 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1486 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2476 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27179 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10369 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1493 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1982 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2217 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25553 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7790 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2441 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25681 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28960 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1490 | 45 | 2 | keepLine, releaseKept |
| histSel | 1466 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1495 | 7 | 2 | liveCell, liveCellOff |
| page | 1777 | 7 | 2 | setPage, settingsChanged |
| sugData | 11875 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35546 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1466 | 4 | 2 | closeNews, showNews |
| memory | 1468 | 4 | 2 | memAdd, memOp |
| fromBand | 1496 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5001 | 3 | 2 | commit, commitWork |
| stopping | 5001 | 3 | 2 | commit, commitWork |
| skinTip | 35611 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1466 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1495 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1566 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1494 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5001 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11337 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11875 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34293 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26394 | 4 | 1 | digitsMark |
| histReveal | 1499 | 3 | 1 | revealHistLine |
| pinch | 1626 | 3 | 1 | bindPinch |
| engineName | 33806 | 3 | 1 | startEngine |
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
| ansResolved | 5542 | 13 | — | 0110-giac-2.js |
| ansAgain | 5560 | 22 | ansLater | 0110-giac-2.js |
| announce | 5605 | 7 | — | 0110-giac-2.js |
| formBoxes | 5638 | 1 | — | 0110-giac-2.js |
| cfRow | 5640 | 1 | — | 0110-giac-2.js |
| cfCol | 5641 | 1 | — | 0110-giac-2.js |
| cfOp | 5642 | 1 | — | 0110-giac-2.js |
| cfBig | 5643 | 1 | — | 0110-giac-2.js |
| cfT | 5644 | 1 | — | 0110-giac-2.js |
| cfLbl | 5645 | 1 | — | 0110-giac-2.js |
| textWidth | 5745 | 1 | — | 0110-giac-2.js |
| cfTeX | 5747 | 1 | — | 0110-giac-2.js |
| renderTeX | 5748 | 4 | — | 0110-giac-2.js |
| scanBox | 5756 | 11 | — | 0110-giac-2.js |
| boxText | 5768 | 5 | — | 0110-giac-2.js |
| isName | 5773 | 1 | — | 0110-giac-2.js |
| asUnknown | 5776 | 5 | — | 0110-giac-2.js |
| formUnknown | 5784 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5786 | 9 | — | 0110-giac-2.js |
| formVar | 5796 | 5 | — | 0110-giac-2.js |
| formValue | 5801 | 10 | — | 0110-giac-2.js |
| eqNames | 5812 | 4 | — | 0110-giac-2.js |
| countEq | 5816 | 1 | — | 0110-giac-2.js |
| formProblems | 5818 | 36 | — | 0110-giac-2.js |
| formMissing | 5855 | 9 | — | 0110-giac-2.js |
| openForm | 5865 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5986 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6048 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6072 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6122 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6126 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6161 | 7 | — | 0110-giac-2.js |
| showCellPos | 6168 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6173 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6201 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6211 | 1 | — | 0110-giac-2.js |
| buildEquations | 6212 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6246 | 2 | — | 0110-giac-2.js |
| removeEquation | 6248 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6259 | 6 | — | 0110-giac-2.js |
| eqSide | 6266 | 5 | — | 0110-giac-2.js |
| solveExpr | 6271 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6285 | 4 | — | 0110-giac-2.js |
| closeForm | 6289 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6301 | 4 | — | 0110-giac-2.js |
| focusBox | 6308 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6317 | 11 | — | 0110-giac-2.js |
| formEnter | 6331 | 17 | — | 0110-giac-2.js |
| formChanged | 6348 | 63 | — | 0110-giac-2.js |
| revealResult | 6415 | 14 | — | 0110-giac-2.js |
| formInsert | 6430 | 17 | — | 0110-giac-2.js |
| formCalculate | 6447 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6480 | 8 | — | 0110-giac-2.js |
| formRestore | 6488 | 8 | — | 0110-giac-2.js |
| formRemember | 6497 | 19 | — | 0110-giac-2.js |
| keepDraft | 6519 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6524 | 5 | — | 0110-giac-2.js |
| formStep | 6530 | 14 | — | 0110-giac-2.js |
| formClear | 6544 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6555 | 23 | — | 0110-giac-2.js |
| matrixCells | 6579 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6589 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6602 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6619 | 11 | — | 0110-giac-2.js |
| pasteValue | 6632 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6640 | 10 | — | 0110-giac-2.js |
| pastedValues | 6651 | 12 | — | 0110-giac-2.js |
| pasteText | 6665 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6671 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6738 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6747 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6776 | 27 | — | 0110-giac-2.js |
| parseBlock | 6803 | 17 | — | 0110-giac-2.js |
| formPaste | 6820 | 42 | — | 0110-giac-2.js |
| splitTop | 6864 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6875 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6918 | 8 | — | 0110-giac-2.js |
| hasX | 6932 | 1 | — | 0110-giac-2.js |
| hasVar | 6933 | 1 | — | 0110-giac-2.js |
| r6 | 6934 | 1 | — | 0110-giac-2.js |
| eqVars | 6935 | 4 | — | 0110-giac-2.js |
| formGraphable | 6939 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6959 | 11 | — | 0110-giac-2.js |
| around | 6970 | 1 | — | 0110-giac-2.js |
| pairText | 6971 | 1 | — | 0110-giac-2.js |
| formGraph | 6972 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7056 | 11 | — | 0120-giac-3.js |
| plotSystem | 7068 | 15 | — | 0120-giac-3.js |
| matrixRows | 7094 | 15 | — | 0120-giac-3.js |
| graphRoute | 7109 | 32 | — | 0120-giac-3.js |
| graphOf | 7141 | 23 | — | 0120-giac-3.js |
| graphLabel | 7165 | 2 | — | 0120-giac-3.js |
| plottable | 7172 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7181 | 1 | — | 0120-giac-3.js |
| beforeClose | 7183 | 4 | — | 0120-giac-3.js |
| selectBox | 7189 | 17 | — | 0120-giac-3.js |
| firstPart | 7208 | 5 | — | 0120-giac-3.js |
| referenceParts | 7226 | 1 | — | 0120-giac-3.js |
| referenceText | 7227 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7228 | 1 | — | 0120-giac-3.js |
| lineRefs | 7230 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7231 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7253 | 16 | — | 0120-giac-3.js |
| rowValue | 7274 | 7 | — | 0120-giac-3.js |
| insertText | 7284 | 7 | — | 0120-giac-3.js |
| wrapValue | 7291 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7305 | 7 | — | 0120-giac-3.js |
| roundHowText | 7313 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7319 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7344 | 4 | — | 0120-giac-3.js |
| halfUlp | 7349 | 5 | — | 0120-giac-3.js |
| keptValue | 7361 | 7 | — | 0120-giac-3.js |
| applyUnc | 7370 | 10 | — | 0120-giac-3.js |
| settlePM | 7384 | 1 | — | 0120-giac-3.js |
| settleUnc | 7389 | 21 | — | 0120-giac-3.js |
| pmRight | 7428 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7429 | 1 | — | 0120-giac-3.js |
| lossKind | 7430 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7445 | 1 | — | 0120-giac-3.js |
| lossFound | 7448 | 17 | — | 0120-giac-3.js |
| settleLoss | 7467 | 31 | — | 0120-giac-3.js |
| lossPreview | 7500 | 6 | — | 0120-giac-3.js |
| decParts | 7508 | 6 | — | 0120-giac-3.js |
| sigDigits | 7515 | 1 | — | 0120-giac-3.js |
| roundSig | 7517 | 12 | — | 0120-giac-3.js |
| decAgree | 7530 | 7 | — | 0120-giac-3.js |
| curPrecision | 7538 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7542 | 1 | — | 0120-giac-3.js |
| ansBack | 7558 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7577 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7580 | 1 | — | 0120-giac-3.js |
| bigTried | 7581 | 1 | — | 0120-giac-3.js |
| hpGet | 7582 | 1 | — | 0120-giac-3.js |
| selUnc | 7586 | 5 | — | 0120-giac-3.js |
| lineUsable | 7592 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7594 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7598 | 5 | — | 0120-giac-3.js |
| refApprox | 7604 | 10 | — | 0120-giac-3.js |
| refineRefs | 7618 | 30 | — | 0120-giac-3.js |
| lineAgain | 7653 | 1 | — | 0120-giac-3.js |
| bigExact | 7654 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7696 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7708 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7714 | 4 | — | 0120-giac-3.js |
| insertResult | 7719 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7757 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7766 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7768 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7774 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7775 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7783 | 1 | — | 0120-giac-3.js |
| renderHistory | 7791 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7830 | 4 | — | 0120-giac-3.js |
| drawOlder | 7834 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7849 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7853 | 12 | — | 0120-giac-3.js |
| historyItem | 7866 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7929 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7955 | 16 | — | 0120-giac-3.js |
| oneItems | 7976 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7977 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7978 | 11 | — | 0120-giac-3.js |
| oneLines | 7989 | 14 | — | 0120-giac-3.js |
| edgeFade | 8005 | 6 | — | 0120-giac-3.js |
| fadeSel | 8015 | 1 | — | 0120-giac-3.js |
| fadesIn | 8016 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8029 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8038 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8064 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8115 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8116 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8124 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8158 | 89 | — | 0120-giac-3.js |
| functionOfX | 8250 | 8 | — | 0120-giac-3.js |
| outerParens | 8259 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8278 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8337 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8347 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8357 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8370 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8374 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8386 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8397 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8400 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8420 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8426 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8427 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8434 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8461 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8481 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8594 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8636 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8825 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8890 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8922 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8942 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10054 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10066 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10089 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10092 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10096 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10113 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10114 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10126 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10137 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10199 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10238 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10353 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10395 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10402 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10403 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10416 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10417 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10418 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10424 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10450 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10458 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10524 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10566 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10575 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10584 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10593 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10603 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10617 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10633 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10638 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10650 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10651 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10652 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10654 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10658 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10661 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10672 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10673 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10688 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10703 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10704 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10706 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10741 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10757 | 16 | — | 0150-a-line-of-the.js |
| isAnsNow | 10776 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10777 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10788 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10801 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10835 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10849 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10989 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10998 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11016 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11025 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11046 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11052 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11073 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11079 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11089 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11104 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11136 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11141 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11180 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11199 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11243 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11310 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11318 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11338 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11343 | 14 | — | 0160-examples.js |
| runStarter | 11357 | 6 | nextOpts | 0160-examples.js |
| useExample | 11505 | 5 | — | 0160-examples.js |
| openExamples | 11510 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11544 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11579 | 7 | — | 0170-catalogs.js |
| catName | 11623 | 1 | — | 0170-catalogs.js |
| openCatalog | 11742 | 73 | — | 0170-catalogs.js |
| catalogRow | 11815 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11848 | 11 | — | 0170-catalogs.js |
| useItem | 11859 | 5 | — | 0170-catalogs.js |
| unitText | 11901 | 5 | — | 0170-catalogs.js |
| loadSugData | 11906 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11913 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11941 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11957 | 15 | — | 0170-catalogs.js |
| unitsIn | 11974 | 14 | — | 0170-catalogs.js |
| unitNote | 11988 | 1 | — | 0170-catalogs.js |
| conversionChips | 11990 | 13 | — | 0170-catalogs.js |
| nameChips | 12005 | 40 | — | 0170-catalogs.js |
| unitCategory | 12046 | 4 | — | 0170-catalogs.js |
| showSuggest | 12050 | 11 | — | 0170-catalogs.js |
| applySuggest | 12062 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12083 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12123 | 62 | — | 0170-catalogs.js |
| argContext | 12190 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12208 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12243 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12271 | 1 | — | 0180-plot.js |
| topParts | 12273 | 12 | — | 0180-plot.js |
| topEquals | 12286 | 9 | — | 0180-plot.js |
| lineItems | 12298 | 28 | — | 0180-plot.js |
| equal2dKey | 12330 | 1 | — | 0180-plot.js |
| equal2dFor | 12331 | 9 | — | 0180-plot.js |
| plotItems | 12340 | 7 | — | 0180-plot.js |
| itemDefines | 12350 | 1 | — | 0180-plot.js |
| boxKind | 12364 | 1 | — | 0180-plot.js |
| tRange | 12366 | 1 | — | 0180-plot.js |
| sampleCurve | 12368 | 27 | — | 0180-plot.js |
| marchCells | 12397 | 48 | — | 0180-plot.js |
| gridAxis | 12445 | 1 | — | 0180-plot.js |
| computeImplicit | 12447 | 50 | — | 0180-plot.js |
| implicitWindow | 12498 | 8 | — | 0180-plot.js |
| shownExpr | 12509 | 1 | — | 0180-plot.js |
| setItems | 12510 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12550 | 1 | — | 0190-sliders.js |
| sliderLetters | 12552 | 13 | — | 0190-sliders.js |
| withSliders | 12566 | 4 | — | 0190-sliders.js |
| sliderOf | 12573 | 9 | — | 0190-sliders.js |
| sliderSet | 12582 | 5 | — | 0190-sliders.js |
| sliderNum | 12588 | 5 | — | 0190-sliders.js |
| sliderValues | 12593 | 5 | — | 0190-sliders.js |
| sliderShown | 12598 | 1 | — | 0190-sliders.js |
| sliderBox | 12601 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12727 | 22 | — | 0190-sliders.js |
| sliderGif | 12751 | 39 | — | 0190-sliders.js |
| frameWithBand | 12791 | 12 | — | 0190-sliders.js |
| closedCurve | 12805 | 6 | — | 0190-sliders.js |
| selfCrossings | 12817 | 35 | — | 0190-sliders.js |
| crossesItself | 12852 | 38 | — | 0190-sliders.js |
| overlapShare | 12893 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12929 | 1 | — | 0190-sliders.js |
| curveValue | 12930 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12944 | 23 | — | 0190-sliders.js |
| computeCurves | 12967 | 9 | — | 0190-sliders.js |
| curvesBox | 12977 | 8 | — | 0190-sliders.js |
| drawCurves | 12985 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13005 | 10 | — | 0190-sliders.js |
| openPlot | 13015 | 197 | — | 0190-sliders.js |
| openPlotWith | 13220 | 30 | — | 0190-sliders.js |
| askEngine | 13256 | 4 | — | 0190-sliders.js |
| numValue | 13264 | 4 | — | 0190-sliders.js |
| exactText | 13269 | 4 | — | 0190-sliders.js |
| applyPending | 13274 | 45 | — | 0190-sliders.js |
| compute | 13319 | 92 | — | 0190-sliders.js |
| autoView | 13411 | 50 | — | 0190-sliders.js |
| ctlRoom | 13462 | 4 | — | 0190-sliders.js |
| withoutRoom | 13467 | 5 | — | 0190-sliders.js |
| gifRoom | 13473 | 5 | — | 0190-sliders.js |
| niceStep | 13478 | 6 | — | 0190-sliders.js |
| engineNum | 13485 | 3 | — | 0190-sliders.js |
| fmt | 13489 | 7 | — | 0190-sliders.js |
| gridValues | 13498 | 8 | — | 0190-sliders.js |
| viewOk | 13507 | 4 | — | 0190-sliders.js |
| draw | 13511 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13622 | 27 | — | 0190-sliders.js |
| shortValue | 13651 | 10 | — | 0190-sliders.js |
| zoom | 13661 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13692 | 134 | — | 0190-sliders.js |
| showPoint | 13826 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13852 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13901 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13902 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13907 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13923 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13927 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13928 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13943 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13970 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13980 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14001 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14053 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14057 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14058 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14060 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14069 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14080 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14091 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14102 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14126 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14139 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14160 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14167 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14174 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14193 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14211 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14213 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14226 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14253 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14255 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14260 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14273 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14281 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14283 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14302 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14325 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14331 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14338 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14357 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14383 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14395 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14408 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14415 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14416 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14418 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14419 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14425 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14442 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14469 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14537 | 56 | — | 0230-area.js |
| syncAreaBox | 14594 | 8 | — | 0230-area.js |
| setAreaOpen | 14604 | 11 | — | 0230-area.js |
| revToggled | 14617 | 11 | — | 0230-area.js |
| revFailed | 14636 | 6 | — | 0230-area.js |
| revLit | 14642 | 1 | — | 0230-area.js |
| revTo3d | 14643 | 25 | — | 0230-area.js |
| revHint | 14670 | 5 | — | 0230-area.js |
| revReady | 14677 | 7 | — | 0230-area.js |
| buildShapes | 14688 | 27 | — | 0230-area.js |
| buildShapes2d | 14715 | 1 | — | 0230-area.js |
| drawShape2d | 14718 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14729 | 19 | — | 0230-area.js |
| areaG | 14748 | 1 | — | 0230-area.js |
| areaTyped | 14752 | 1 | — | 0230-area.js |
| areaPairChanged | 14753 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14820 | 16 | — | 0230-area.js |
| findCrossings | 14838 | 32 | — | 0230-area.js |
| niceNumber | 14872 | 14 | — | 0230-area.js |
| short | 14886 | 1 | — | 0230-area.js |
| numberPart | 14888 | 4 | — | 0230-area.js |
| splitRoots | 14893 | 8 | — | 0230-area.js |
| computeArea | 14904 | 10 | — | 0230-area.js |
| areaKey | 14915 | 4 | — | 0230-area.js |
| showAreaMode | 14919 | 7 | — | 0230-area.js |
| setAreaMode | 14926 | 11 | — | 0230-area.js |
| revealArea | 14938 | 9 | — | 0230-area.js |
| computeAreaOnly | 14948 | 72 | — | 0230-area.js |
| numberPartVec | 15020 | 1 | — | 0230-area.js |
| seriesY | 15023 | 11 | — | 0230-area.js |
| drawArea | 15034 | 88 | — | 0230-area.js |
| fmtK | 15123 | 5 | — | 0230-area.js |
| revState | 15129 | 4 | — | 0230-area.js |
| revUndoable | 15133 | 12 | — | 0230-area.js |
| revRestore | 15145 | 7 | — | 0230-area.js |
| revOpen | 15153 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15172 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15173 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15175 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15180 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15190 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15193 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15206 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15240 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15247 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15255 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15275 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15285 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15289 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15344 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15346 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15484 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15511 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15591 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15735 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15767 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15780 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15796 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15797 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15799 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15811 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15824 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15831 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15835 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15846 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16052 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16069 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16235 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16253 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16256 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16280 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16300 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16307 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16332 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16345 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16411 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16525 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16560 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16573 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16603 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16625 | 1 | — | 0260-volume.js |
| shapeTo3d | 16627 | 7 | — | 0260-volume.js |
| buildVolume3d | 16634 | 143 | — | 0260-volume.js |
| volumeAuto | 16779 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16791 | 6 | — | 0260-volume.js |
| drawSphere | 16799 | 25 | — | 0260-volume.js |
| clearVolume | 16825 | 8 | — | 0260-volume.js |
| setVolumeShade | 16835 | 15 | — | 0260-volume.js |
| solidNow | 16858 | 7 | — | 0260-volume.js |
| showSolidValues | 16865 | 17 | — | 0260-volume.js |
| solidRefresh | 16883 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16888 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16895 | 30 | — | 0260-volume.js |
| volumeSetup | 16926 | 10 | — | 0260-volume.js |
| realRegion | 16946 | 9 | — | 0260-volume.js |
| findRealRegion | 16955 | 58 | — | 0260-volume.js |
| signChanges | 17014 | 9 | — | 0260-volume.js |
| polar | 17023 | 1 | — | 0260-volume.js |
| regionExpr | 17026 | 6 | — | 0260-volume.js |
| regionNumeric | 17034 | 10 | — | 0260-volume.js |
| regionDigits | 17045 | 1 | — | 0260-volume.js |
| regionExact | 17051 | 1 | — | 0260-volume.js |
| regionIntegral | 17054 | 9 | — | 0260-volume.js |
| aboutValue | 17064 | 1 | — | 0260-volume.js |
| computeVolume | 17067 | 32 | — | 0260-volume.js |
| encOffer | 17102 | 9 | — | 0260-volume.js |
| computeSurface | 17113 | 64 | — | 0260-volume.js |
| encD | 17200 | 1 | — | 0260-volume.js |
| encGrid | 17202 | 5 | — | 0260-volume.js |
| encParts | 17208 | 22 | — | 0260-volume.js |
| encEdge | 17232 | 14 | — | 0260-volume.js |
| nearSimples | 17247 | 12 | — | 0260-volume.js |
| nearSimple | 17259 | 1 | — | 0260-volume.js |
| shiftSq | 17261 | 1 | — | 0260-volume.js |
| encValues | 17263 | 1 | — | 0260-volume.js |
| encRound | 17265 | 39 | — | 0260-volume.js |
| encRect | 17306 | 33 | — | 0260-volume.js |
| encSum | 17341 | 28 | — | 0260-volume.js |
| encNumeric | 17371 | 6 | — | 0260-volume.js |
| encText | 17378 | 12 | — | 0260-volume.js |
| encExpr | 17392 | 13 | — | 0260-volume.js |
| encIntegral | 17407 | 20 | — | 0260-volume.js |
| encRegion | 17430 | 34 | — | 0260-volume.js |
| computeEnclosed | 17465 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17555 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17556 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17570 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17587 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17589 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17688 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17760 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17777 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17777 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17779 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17786 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17801 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17809 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17815 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17849 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17859 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17871 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17955 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17961 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17979 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18052 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18054 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18063 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18088 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18119 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18185 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18205 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18218 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18229 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18230 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18236 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18286 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18287 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18293 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18317 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18326 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18357 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18364 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18367 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18374 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18392 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18396 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18419 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18426 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18431 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18432 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18612 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18625 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18675 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18683 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18699 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18733 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18751 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18752 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18759 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18765 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18777 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18782 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18797 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18816 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18837 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18887 | 10 | — | 0290-3d-plot-1.js |
| labText | 18898 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18901 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18902 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18913 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18928 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18933 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18952 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18967 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18996 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18998 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19000 | 1 | — | 0290-3d-plot-1.js |
| digits | 19002 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19012 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19016 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19023 | 29 | — | 0290-3d-plot-1.js |
| digText | 19053 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19062 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19064 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19066 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19070 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19082 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19162 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19171 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19187 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19194 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19363 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19390 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19419 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19440 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19452 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19465 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19478 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19538 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19541 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19570 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19648 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19679 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19721 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19767 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19774 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19780 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19789 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19794 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19800 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19801 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19802 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19806 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19807 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19808 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19816 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19868 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19892 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19949 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19979 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20010 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20034 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20041 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20096 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20103 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20314 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20333 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20376 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20379 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20380 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20382 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20386 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20392 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20507 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20555 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20575 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20710 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20723 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20780 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20901 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21066 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21109 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21309 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21330 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21332 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21343 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21362 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21393 | 1 | — | 0310-3d-plot-3.js |
| pp | 21395 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21398 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21405 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21415 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21422 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21460 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21500 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21508 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21515 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21545 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21547 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21554 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21571 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21585 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21660 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21775 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21845 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21874 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21927 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21952 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22011 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22023 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22275 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22279 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23062 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23075 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23096 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23127 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23347 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23348 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23350 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23359 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23360 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23362 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23365 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23366 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23372 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23383 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23384 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23397 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23430 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23442 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23462 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23485 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23509 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23530 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23545 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23565 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23590 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23600 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23623 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23652 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24176 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24182 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24184 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24203 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24261 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24265 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24271 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24279 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24291 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24493 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24496 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24499 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24500 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24501 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24527 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24534 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24546 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24555 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24575 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24598 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24604 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24608 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24627 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24665 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24709 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24743 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24745 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24746 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24752 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24754 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24766 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24779 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24791 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24802 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24821 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24834 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24856 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24863 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24875 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24880 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24925 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24953 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24968 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25005 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25073 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25284 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25309 | 14 | — | 0380-user-definitions.js |
| noteNames | 25324 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25340 | 26 | — | 0380-user-definitions.js |
| renameDef | 25370 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25379 | 1 | — | 0380-user-definitions.js |
| openDefs | 25380 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25527 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25535 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25554 | 9 | — | 0390-exchange-rates.js |
| openRates | 25563 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25597 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25607 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25608 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25617 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25628 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25638 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25682 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25702 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25713 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25726 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25739 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25740 | 28 | — | 0400-history-search-selection.js |
| selKey | 25773 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25774 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25798 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25823 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25831 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25859 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25867 | 12 | — | 0400-history-search-selection.js |
| selMore | 25879 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 25952 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25957 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25969 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 25970 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25986 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25995 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26020 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26045 | 12 | — | 0410-memory-keys.js |
| showMemory | 26057 | 6 | — | 0410-memory-keys.js |
| memOp | 26069 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26086 | 3 | — | 0410-memory-keys.js |
| memAdd | 26089 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26139 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26156 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26166 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26172 | 5 | — | 0420-what-is-new.js |
| closeNews | 26179 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26180 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26225 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26248 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26249 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26252 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26263 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26265 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26294 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26304 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26309 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26318 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26368 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26370 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26386 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26395 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26404 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26422 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26444 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26462 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26471 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26488 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26491 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26497 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26506 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26516 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26527 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26550 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26571 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26572 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26586 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26592 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26598 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26613 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26717 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26724 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26752 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26758 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26767 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26774 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26783 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26788 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26793 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26794 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26795 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26804 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26809 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26820 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26827 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26851 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26854 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26871 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26902 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26909 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26912 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26915 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26919 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26930 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26949 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27164 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27182 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27184 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27192 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27195 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27204 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27211 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27218 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27246 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27247 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27251 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27263 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27277 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27339 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27372 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27461 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27474 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27507 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27570 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27572 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27608 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27615 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27617 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27618 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27620 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27620 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27621 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27623 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27625 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27626 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27629 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27633 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27633 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27635 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27636 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27637 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27639 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27641 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27654 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27660 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27663 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27664 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27668 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27729 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27739 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27749 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27852 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27927 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27977 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28050 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28090 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28095 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28101 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28159 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28168 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28188 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28189 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28190 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28192 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28195 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28196 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28242 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28261 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28267 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28273 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28319 | 1 | — | 0450-conversion.js |
| fuelFrom | 28320 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28323 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28342 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28344 | 5 | — | 0460-statistics-1.js |
| statNum | 28350 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28365 | 5 | — | 0460-statistics-1.js |
| statVal | 28374 | 4 | — | 0460-statistics-1.js |
| statPlain | 28386 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28397 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28409 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28421 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28434 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28441 | 4 | — | 0460-statistics-1.js |
| statMedian | 28451 | 1 | — | 0460-statistics-1.js |
| statSum | 28455 | 5 | — | 0460-statistics-1.js |
| statOne | 28461 | 17 | — | 0460-statistics-1.js |
| allSame | 28481 | 1 | — | 0460-statistics-1.js |
| statLine | 28484 | 17 | — | 0460-statistics-1.js |
| statR2 | 28503 | 10 | — | 0460-statistics-1.js |
| statModels | 28514 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28633 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28643 | 14 | — | 0460-statistics-1.js |
| slipKey | 28685 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28687 | 155 | — | 0460-statistics-1.js |
| importDecode | 28857 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28874 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28895 | 7 | — | 0460-statistics-1.js |
| importParse | 28903 | 33 | — | 0460-statistics-1.js |
| importFailText | 28936 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28947 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28962 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29037 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29061 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29067 | 2 | — | 0460-statistics-1.js |
| noteWord | 29070 | 1 | — | 0460-statistics-1.js |
| noteUses | 29072 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29086 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29749 | 9 | — | 0460-statistics-1.js |
| DISTS | 29759 | 7 | — | 0460-statistics-1.js |
| distCheck | 29768 | 7 | — | 0460-statistics-1.js |
| distPdf | 29776 | 14 | — | 0460-statistics-1.js |
| distMoments | 29811 | 7 | — | 0470-statistics-2.js |
| distRange | 29818 | 8 | — | 0470-statistics-2.js |
| distExpr | 29832 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29849 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29892 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29920 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29936 | 8 | — | 0470-statistics-2.js |
| tickNum | 29944 | 1 | — | 0470-statistics-2.js |
| binStep | 29948 | 10 | — | 0470-statistics-2.js |
| statPoly | 29959 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29980 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29982 | 1 | — | 0470-statistics-2.js |
| statsNow | 29988 | 1 | — | 0470-statistics-2.js |
| statsWith | 29995 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30007 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30030 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30044 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30781 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31146 | 1 | — | 0480-tools-1.js |
| toolMatches | 31147 | 6 | — | 0480-tools-1.js |
| toolTexts | 31158 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31171 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31180 | 4 | — | 0480-tools-1.js |
| toolMoment | 31189 | 1 | — | 0480-tools-1.js |
| toolCopy | 31190 | 1 | — | 0480-tools-1.js |
| toolKeep | 31191 | 1 | — | 0480-tools-1.js |
| toolMemo | 31193 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31194 | 1 | — | 0480-tools-1.js |
| itApi | 31195 | 8 | — | 0480-tools-1.js |
| loadCAD | 31204 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31210 | 4 | — | 0480-tools-1.js |
| cadApi | 31214 | 12 | — | 0480-tools-1.js |
| openCAD | 31226 | 4 | — | 0480-tools-1.js |
| pickCad | 31232 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31257 | 8 | — | 0480-tools-1.js |
| cadArrived | 31265 | 26 | — | 0480-tools-1.js |
| loadAR | 31292 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31295 | 4 | — | 0480-tools-1.js |
| arApi | 31301 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31308 | 3 | — | 0480-tools-1.js |
| loadTech | 31314 | 4 | — | 0480-tools-1.js |
| jsonOf | 31318 | 1 | — | 0480-tools-1.js |
| techApi | 31319 | 23 | — | 0480-tools-1.js |
| openTech | 31342 | 3 | — | 0480-tools-1.js |
| addToolLine | 31347 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31360 | 1 | — | 0480-tools-1.js |
| itKindOf | 31365 | 15 | — | 0480-tools-1.js |
| itWork | 31380 | 4 | — | 0480-tools-1.js |
| itPreview | 31385 | 8 | — | 0480-tools-1.js |
| itCommit | 31394 | 8 | — | 0480-tools-1.js |
| updateItBand | 31405 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31421 | 3 | — | 0480-tools-1.js |
| useTool | 31424 | 11 | — | 0480-tools-1.js |
| toolRow | 31435 | 5 | — | 0480-tools-1.js |
| openTools | 31440 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31483 | 2 | — | 0480-tools-1.js |
| PV | 31486 | 23 | — | 0480-tools-1.js |
| PHYS | 31511 | 144 | — | 0480-tools-1.js |
| sigDigits | 31656 | 8 | — | 0480-tools-1.js |
| sigRound | 31666 | 13 | — | 0480-tools-1.js |
| unitShow | 31680 | 1 | — | 0480-tools-1.js |
| supNum | 31681 | 1 | — | 0480-tools-1.js |
| unitDim | 31684 | 8 | — | 0480-tools-1.js |
| physValue | 31694 | 11 | — | 0480-tools-1.js |
| physParse | 31706 | 6 | — | 0480-tools-1.js |
| physSolve | 31713 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31753 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31952 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31953 | 1 | — | 0480-tools-1.js |
| prRng | 31956 | 5 | — | 0480-tools-1.js |
| prGcd | 31961 | 1 | — | 0480-tools-1.js |
| prQ | 31962 | 1 | — | 0480-tools-1.js |
| prQtext | 31963 | 1 | — | 0480-tools-1.js |
| prPoly | 31966 | 9 | — | 0480-tools-1.js |
| prMake | 31976 | 75 | — | 0480-tools-1.js |
| prSteps | 32052 | 1 | — | 0480-tools-1.js |
| prAsk | 32053 | 6 | — | 0480-tools-1.js |
| prAnswer | 32060 | 8 | — | 0480-tools-1.js |
| prParts | 32069 | 7 | — | 0480-tools-1.js |
| prJudge | 32077 | 23 | — | 0480-tools-1.js |
| prHint | 32101 | 11 | — | 0480-tools-1.js |
| prRedo | 32112 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32113 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32114 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32118 | 2 | — | 0480-tools-1.js |
| prIsIT | 32120 | 1 | — | 0480-tools-1.js |
| prSub | 32121 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32122 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32123 | 76 | — | 0480-tools-1.js |
| prAskIT | 32199 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32225 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32237 | 18 | — | 0480-tools-1.js |
| prHintIT | 32256 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32284 | 32 | — | 0480-tools-1.js |
| itGoName | 32432 | 6 | — | 0490-tools-2.js |
| itGo | 32438 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32443 | 23 | — | 0490-tools-2.js |
| openITIndex | 32466 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32480 | 13 | — | 0490-tools-2.js |
| prPrint | 32493 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32503 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32613 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32697 | 1 | — | 0490-tools-2.js |
| cardOf | 32706 | 1 | — | 0490-tools-2.js |
| levelName | 32707 | 1 | — | 0490-tools-2.js |
| openLearn | 32708 | 30 | — | 0490-tools-2.js |
| cardGraph | 32739 | 34 | — | 0490-tools-2.js |
| cardExample | 32776 | 18 | — | 0490-tools-2.js |
| cardSection | 32794 | 1 | — | 0490-tools-2.js |
| symLearned | 32811 | 1 | — | 0490-tools-2.js |
| symDictInto | 32812 | 26 | — | 0490-tools-2.js |
| symExample | 32840 | 5 | — | 0490-tools-2.js |
| symSlider | 32846 | 25 | — | 0490-tools-2.js |
| openSymCard | 32872 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32899 | 33 | — | 0490-tools-2.js |
| openCard | 32933 | 34 | — | 0490-tools-2.js |
| autoArgs | 32968 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32978 | 27 | — | 0490-tools-2.js |
| keyWhere | 33009 | 8 | — | 0490-tools-2.js |
| howShown | 33017 | 1 | — | 0490-tools-2.js |
| howGo | 33018 | 1 | — | 0490-tools-2.js |
| howRow | 33019 | 9 | — | 0490-tools-2.js |
| cardForLine | 33029 | 24 | — | 0490-tools-2.js |
| cardKeys | 33054 | 1 | — | 0490-tools-2.js |
| cardHow | 33059 | 7 | — | 0490-tools-2.js |
| lsE | 33067 | 1 | — | 0490-tools-2.js |
| lsS | 33068 | 1 | — | 0490-tools-2.js |
| lessonFill | 33079 | 10 | — | 0490-tools-2.js |
| prHow | 33090 | 1 | — | 0490-tools-2.js |
| unitSheet | 33093 | 10 | — | 0490-tools-2.js |
| newestLine | 33106 | 1 | — | 0490-tools-2.js |
| openToolId | 33107 | 1 | — | 0490-tools-2.js |
| open3dTry | 33108 | 7 | — | 0490-tools-2.js |
| needLine | 33115 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33116 | 36 | — | 0490-tools-2.js |
| openAppCard | 33152 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33171 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33176 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33184 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33196 | 8 | — | 0500-lists.js |
| openLists | 33204 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33214 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33273 | 2 | — | 0510-result-actions.js |
| copyActs | 33275 | 1 | — | 0510-result-actions.js |
| valueSheet | 33276 | 6 | — | 0510-result-actions.js |
| resultSheet | 33284 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33298 | 7 | — | 0510-result-actions.js |
| keepResult | 33310 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33477 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33679 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33715 | 10 | — | 0520-settings.js |
| fitBar | 33731 | 8 | — | 0520-settings.js |
| fitEntry | 33749 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33765 | 10 | — | 0520-settings.js |
| precisionSheet | 33776 | 14 | — | 0520-settings.js |
| cycle | 33790 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33816 | 5 | — | 0530-about.js |
| shareApp | 33822 | 6 | — | 0530-about.js |
| sendFeedback | 33830 | 9 | — | 0530-about.js |
| openAbout | 33839 | 51 | — | 0530-about.js |
| loadLicenses | 33891 | 10 | — | 0530-about.js |
| openLicenses | 33901 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33931 | 1 | — | 0540-pro.js |
| proPrompt | 33937 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33974 | 5 | — | 0540-pro.js |
| openTerms | 33982 | 1 | — | 0540-pro.js |
| cautionLine | 33988 | 4 | — | 0540-pro.js |
| joinSentences | 33993 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33998 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34010 | 1 | — | 0540-pro.js |
| PRO_LINE | 34012 | 24 | — | 0540-pro.js |
| PRO_INFO | 34037 | 32 | — | 0540-pro.js |
| proFeatures | 34073 | 7 | — | 0540-pro.js |
| proIco | 34103 | 6 | — | 0540-pro.js |
| freeFeatures | 34110 | 6 | — | 0540-pro.js |
| openPro | 34116 | 7 | — | 0540-pro.js |
| proStrip | 34127 | 18 | — | 0540-pro.js |
| fillPro | 34145 | 78 | — | 0540-pro.js |
| buyPro | 34223 | 4 | — | 0540-pro.js |
| restorePro | 34227 | 5 | — | 0540-pro.js |
| proChanged | 34233 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34249 | 30 | — | 0550-export.js |
| plainNumber | 34284 | 4 | — | 0550-export.js |
| clearHistImport | 34296 | 4 | histImport | 0550-export.js |
| importHistory | 34300 | 6 | histImport | 0550-export.js |
| csvContext | 34321 | 6 | — | 0550-export.js |
| readContext | 34327 | 13 | — | 0550-export.js |
| mapSnapshot | 34340 | 1 | — | 0550-export.js |
| fitFormOk | 34345 | 1 | — | 0550-export.js |
| histArith | 34351 | 28 | — | 0550-export.js |
| histValueOk | 34379 | 1 | — | 0550-export.js |
| histDec | 34387 | 1 | — | 0550-export.js |
| histKindCell | 34395 | 1 | — | 0550-export.js |
| histValueCell | 34402 | 1 | — | 0550-export.js |
| histSolFits | 34405 | 9 | — | 0550-export.js |
| histValueFits | 34417 | 21 | — | 0550-export.js |
| histToolFromFile | 34442 | 15 | — | 0550-export.js |
| histKeyExpr | 34458 | 1 | — | 0550-export.js |
| histFromComma | 34460 | 7 | — | 0550-export.js |
| histFromFile | 34471 | 6 | — | 0550-export.js |
| histExprFromFile | 34480 | 4 | — | 0550-export.js |
| histMinute | 34486 | 1 | — | 0550-export.js |
| histFileSame | 34499 | 23 | — | 0550-export.js |
| histAnswerKey | 34525 | 6 | — | 0550-export.js |
| histSameLine | 34534 | 2 | — | 0550-export.js |
| renumberRead | 34540 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34555 | 6 | — | 0550-export.js |
| parseHistoryFile | 34562 | 91 | — | 0550-export.js |
| histCsvKey | 34678 | 1 | — | 0550-export.js |
| readHistoryFile | 34687 | 85 | histPinned | 0550-export.js |
| historyFileText | 34776 | 1 | — | 0550-export.js |
| exportHistory | 34779 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34810 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34815 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34823 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34833 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34839 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34848 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34866 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34896 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34919 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34926 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34961 | 7 | — | 0570-back-pause.js |
| resetKeys | 34972 | 5 | — | 0570-back-pause.js |
| resetSheet | 34977 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35002 | 12 | — | 0570-back-pause.js |
| undoReady | 35016 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35020 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35022 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35025 | 7 | — | 0570-back-pause.js |
| resetAll | 35032 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35062 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35068 | 10 | — | 0570-back-pause.js |
| resetUndo | 35078 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35138 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35147 | 4 | — | 0570-back-pause.js |
| plainObj | 35151 | 1 | — | 0570-back-pause.js |
| keptInner | 35153 | 1 | — | 0570-back-pause.js |
| nameOk | 35155 | 1 | — | 0570-back-pause.js |
| textOk | 35156 | 1 | — | 0570-back-pause.js |
| defVarOk | 35157 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35158 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35161 | 2 | — | 0570-back-pause.js |
| backupValue | 35164 | 53 | — | 0570-back-pause.js |
| backupCheck | 35220 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35269 | 4 | — | 0570-back-pause.js |
| utf8Size | 35294 | 10 | — | 0570-back-pause.js |
| megabytes | 35304 | 1 | — | 0570-back-pause.js |
| groupedInt | 35305 | 1 | — | 0570-back-pause.js |
| backupOver | 35307 | 35 | — | 0570-back-pause.js |
| backupData | 35343 | 23 | — | 0570-back-pause.js |
| backupExport | 35366 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35403 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35417 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35435 | 13 | — | 0570-back-pause.js |
| backupArrived | 35449 | 7 | — | 0570-back-pause.js |
| backupSheet | 35457 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35487 | 12 | — | 0570-back-pause.js |
| backupApply | 35499 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35547 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35548 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35581 | 3 | — | 0580-boot.js |
| activeSkin | 35584 | 1 | — | 0580-boot.js |
| skinFace | 35586 | 6 | — | 0580-boot.js |
| openSettingAt | 35593 | 8 | — | 0580-boot.js |
| openThemes | 35602 | 5 | — | 0580-boot.js |
| closeSkinTip | 35612 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35613 | 21 | skinTip | 0580-boot.js |
| tellBars | 35637 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35647 | 7 | — | 0580-boot.js |
| addKeyHint | 35655 | 4 | — | 0580-boot.js |
| syncKeyHints | 35659 | 6 | — | 0580-boot.js |
| fitKeyHints | 35667 | 13 | — | 0580-boot.js |
| applyTheme | 35681 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35712 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35736 | 20 | — | 0580-boot.js |
| chooseLanguage | 35759 | 5 | — | 0580-boot.js |
| langAutoLabel | 35765 | 5 | — | 0580-boot.js |
| langAutoNote | 35770 | 1 | — | 0580-boot.js |
| setLanguage | 35771 | 25 | — | 0580-boot.js |
| boot | 35820 | 28 | — | 0580-boot.js |
| startupMark | 35853 | 8 | — | 0580-boot.js |
| startEngine | 35861 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
