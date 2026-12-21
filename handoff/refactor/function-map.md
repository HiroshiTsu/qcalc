# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,874、ページの関数の一番上の関数 1,566、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22274 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30017 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29059 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23647 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22018 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5021 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26922 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25068 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15841 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33450 | 202 | settings | 0520-settings.js |
| openPlot | 13010 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21104 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24286 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31726 | 191 | tools | 0480-tools-1.js |
| openWhole | 8634 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18427 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20098 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19189 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16064 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20896 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30754 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28660 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25375 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31484 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16629 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15586 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10845 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15341 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13687 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20570 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10993 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1485 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2475 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27152 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1383 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10367 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1492 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1981 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2216 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25548 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7788 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2440 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25676 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28933 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1489 | 45 | 2 | keepLine, releaseKept |
| histSel | 1465 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1494 | 7 | 2 | liveCell, liveCellOff |
| page | 1776 | 7 | 2 | setPage, settingsChanged |
| sugData | 11870 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35502 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1465 | 4 | 2 | closeNews, showNews |
| memory | 1467 | 4 | 2 | memAdd, memOp |
| fromBand | 1495 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 4998 | 3 | 2 | commit, commitWork |
| stopping | 4998 | 3 | 2 | commit, commitWork |
| skinTip | 35567 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1465 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1494 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1565 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1493 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4998 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11332 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11870 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34247 | 1 | 2 | clearHistImport, importHistory |
| S | 690 | 79 | 1 | openSettings |
| NF | 761 | 46 | 1 | applyNumFmt |
| commaMode | 761 | 36 | 1 | applyNumFmt |
| engineReady | 3043 | 11 | 1 | startEngine |
| ansNos | 1400 | 8 | 1 | setAnsNos |
| PRO | 970 | 6 | 1 | proChanged |
| keysFolded | 2025 | 6 | 1 | foldKeys |
| dualKeys | 1981 | 5 | 1 | applyDualKeys |
| histTouching | 1508 | 4 | 1 | histTouchEnd |
| rpnKeys | 1934 | 4 | 1 | buildKeypad |
| digitsSeen | 26367 | 4 | 1 | digitsMark |
| histReveal | 1498 | 3 | 1 | revealHistLine |
| pinch | 1625 | 3 | 1 | bindPinch |
| engineName | 33754 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1493 | 2 | 1 | showPreview |
| progEl | 2153 | 2 | 1 | progBand |
| previewTimer | 3043 | 2 | 1 | exprChanged |
| busyTimer | 4998 | 2 | 1 | commitWork |
| flashTimer | 5292 | 2 | 1 | flashRecorded |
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
| digitSpaces | 894 | 20 | — | 0050-number-format.js |
| groupedRun | 917 | 11 | — | 0050-number-format.js |
| formatProblem | 929 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 971 | 8 | — | 0060-pro.js |
| proOffered | 979 | 1 | — | 0060-pro.js |
| hasPro | 980 | 1 | — | 0060-pro.js |
| proGate | 1051 | 6 | — | 0060-pro.js |
| maxPrecision | 1057 | 1 | — | 0060-pro.js |
| try3dLeft | 1067 | 4 | — | 0060-pro.js |
| can3d | 1071 | 1 | — | 0060-pro.js |
| may3d | 1073 | 1 | — | 0060-pro.js |
| open3dOk | 1075 | 6 | — | 0060-pro.js |
| startTry3d | 1081 | 6 | — | 0060-pro.js |
| endTry3d | 1088 | 7 | — | 0060-pro.js |
| showTry3d | 1095 | 1 | — | 0060-pro.js |
| trycadLeft | 1100 | 1 | — | 0060-pro.js |
| trycadMark | 1104 | 1 | — | 0060-pro.js |
| trycadWasOn | 1105 | 1 | — | 0060-pro.js |
| cadOk | 1106 | 12 | — | 0060-pro.js |
| endTrycad | 1118 | 6 | — | 0060-pro.js |
| left3d | 1126 | 6 | — | 0060-pro.js |
| reviewApi | 1156 | 4 | — | 0060-pro.js |
| reviewRec | 1160 | 1 | — | 0060-pro.js |
| installTime | 1168 | 6 | — | 0060-pro.js |
| reviewWhy | 1175 | 22 | — | 0060-pro.js |
| reviewMoment | 1198 | 6 | — | 0060-pro.js |
| askReview | 1204 | 6 | — | 0060-pro.js |
| reviewNote | 1210 | 1 | — | 0060-pro.js |
| noteUse | 1216 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1221 | 9 | — | 0060-pro.js |
| reviewDone | 1231 | 7 | — | 0060-pro.js |
| decimalsOnly | 1245 | 1 | — | 0060-pro.js |
| optsFor | 1246 | 4 | — | 0060-pro.js |
| addNotes | 1253 | 4 | — | 0060-pro.js |
| exactBeside | 1260 | 4 | — | 0060-pro.js |
| plainerForms | 1264 | 16 | — | 0060-pro.js |
| engineOpts | 1280 | 7 | — | 0060-pro.js |
| timeLimit | 1290 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1308 | 14 | — | 0070-history.js |
| histLineCheck | 1348 | 16 | — | 0070-history.js |
| validAnsNo | 1364 | 1 | — | 0070-history.js |
| histNoOf | 1382 | 1 | — | 0070-history.js |
| numberLines | 1385 | 6 | histNo | 0070-history.js |
| ansSkip | 1399 | 1 | — | 0070-history.js |
| setAnsNos | 1408 | 4 | ansNos | 0070-history.js |
| ansOf | 1414 | 13 | — | 0070-history.js |
| ansFollowHistory | 1429 | 12 | — | 0070-history.js |
| ansNowIndex | 1442 | 6 | — | 0070-history.js |
| saveHistoryNow | 1455 | 1 | — | 0070-history.js |
| trimHistory | 1458 | 6 | — | 0070-history.js |
| clip | 1470 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1519 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1525 | 1 | — | 0080-elements-1.js |
| histUser | 1526 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1527 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1553 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1568 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1579 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1601 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1607 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1626 | 1 | — | 0080-elements-1.js |
| pinchApply | 1629 | 9 | — | 0080-elements-1.js |
| freezeLong | 1642 | 9 | — | 0080-elements-1.js |
| thawLong | 1651 | 1 | — | 0080-elements-1.js |
| bindPinch | 1652 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1762 | 1 | — | 0080-elements-1.js |
| makeKey | 1801 | 44 | — | 0080-elements-1.js |
| bindPress | 1848 | 26 | — | 0080-elements-1.js |
| openVarPop | 1877 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1891 | 1 | — | 0080-elements-1.js |
| symPage | 1895 | 22 | — | 0080-elements-1.js |
| symFields | 1918 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1935 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1983 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2006 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2007 | 12 | — | 0080-elements-1.js |
| foldKeys | 2026 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2042 | 35 | — | 0080-elements-1.js |
| setPage | 2077 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2090 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2103 | 9 | — | 0080-elements-1.js |
| progOn | 2123 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2124 | 4 | — | 0080-elements-1.js |
| progType | 2129 | 7 | — | 0080-elements-1.js |
| progInt | 2137 | 5 | — | 0080-elements-1.js |
| progParts | 2142 | 11 | — | 0080-elements-1.js |
| progBand | 2154 | 10 | progEl | 0080-elements-1.js |
| progSave | 2164 | 1 | — | 0080-elements-1.js |
| rpnClean | 2180 | 9 | — | 0080-elements-1.js |
| rpnItem | 2190 | 8 | — | 0080-elements-1.js |
| rpnLine | 2199 | 1 | — | 0080-elements-1.js |
| rpnFill | 2201 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2208 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2215 | 1 | — | 0080-elements-1.js |
| rpnSave | 2217 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2218 | 1 | — | 0080-elements-1.js |
| rpnKey | 2222 | 7 | — | 0080-elements-1.js |
| rpnArg | 2232 | 14 | — | 0080-elements-1.js |
| rpnWork | 2249 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2259 | 1 | — | 0080-elements-1.js |
| rpnTake | 2260 | 15 | — | 0080-elements-1.js |
| rpnOp | 2275 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2300 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2311 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2322 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2328 | 7 | — | 0080-elements-1.js |
| rpnShown | 2339 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2352 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2383 | 6 | — | 0080-elements-1.js |
| progRefresh | 2390 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2395 | 37 | — | 0080-elements-1.js |
| offerUndo | 2441 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2446 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2464 | 8 | — | 0080-elements-1.js |
| tgt | 2476 | 1 | — | 0080-elements-1.js |
| targetChanged | 2477 | 1 | — | 0080-elements-1.js |
| boxSelected | 2479 | 1 | — | 0080-elements-1.js |
| insert | 2480 | 32 | — | 0080-elements-1.js |
| naturalKey | 2517 | 17 | — | 0080-elements-1.js |
| naturalMove | 2536 | 11 | — | 0080-elements-1.js |
| mlOn | 2554 | 1 | — | 0080-elements-1.js |
| mlLoad | 2555 | 10 | — | 0080-elements-1.js |
| mlSetup | 2566 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2595 | 1 | — | 0080-elements-1.js |
| mlFromField | 2598 | 12 | — | 0080-elements-1.js |
| mlChanged | 2611 | 12 | — | 0080-elements-1.js |
| mlTidy | 2626 | 5 | — | 0080-elements-1.js |
| mlWords | 2632 | 5 | — | 0080-elements-1.js |
| mlTeX | 2642 | 15 | — | 0080-elements-1.js |
| mlInsert | 2658 | 11 | — | 0080-elements-1.js |
| mlAction | 2670 | 9 | — | 0080-elements-1.js |
| action | 2679 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2769 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2887 | 14 | — | 0080-elements-1.js |
| autosize | 2901 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2923 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2930 | 15 | — | 0080-elements-1.js |
| revealX | 2945 | 15 | — | 0080-elements-1.js |
| focusExpr | 2960 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2978 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3010 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3026 | 7 | — | 0090-elements-2.js |
| normalizeField | 3033 | 7 | — | 0090-elements-2.js |
| noteField | 3050 | 9 | — | 0090-elements-2.js |
| stepField | 3059 | 13 | — | 0090-elements-2.js |
| syncTyping | 3074 | 1 | — | 0090-elements-2.js |
| exprChanged | 3075 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3096 | 1 | — | 0090-elements-2.js |
| updateMathView | 3100 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3130 | 8 | — | 0090-elements-2.js |
| mathMarks | 3141 | 9 | — | 0090-elements-2.js |
| naturalSource | 3153 | 8 | — | 0090-elements-2.js |
| revealAt | 3161 | 10 | — | 0090-elements-2.js |
| revealIn | 3172 | 5 | — | 0090-elements-2.js |
| inputNotes | 3207 | 80 | — | 0090-elements-2.js |
| withNotes | 3288 | 10 | — | 0090-elements-2.js |
| previewFor | 3300 | 25 | — | 0090-elements-2.js |
| runPreview | 3325 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3362 | 16 | — | 0090-elements-2.js |
| shownText | 3379 | 6 | — | 0090-elements-2.js |
| displayResult | 3385 | 6 | — | 0090-elements-2.js |
| copyResultText | 3393 | 5 | — | 0090-elements-2.js |
| latexOf | 3401 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3435 | 20 | — | 0090-elements-2.js |
| ungroupText | 3457 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3463 | 4 | — | 0090-elements-2.js |
| resultText | 3467 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3478 | 40 | — | 0090-elements-2.js |
| supText | 3531 | 1 | — | 0090-elements-2.js |
| topApprox | 3533 | 13 | — | 0090-elements-2.js |
| resultLines | 3547 | 7 | — | 0090-elements-2.js |
| hasUnits | 3555 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3560 | 7 | — | 0090-elements-2.js |
| numberNodes | 3570 | 41 | — | 0090-elements-2.js |
| plainInto | 3612 | 13 | — | 0090-elements-2.js |
| groupText | 3631 | 14 | — | 0090-elements-2.js |
| mathWords | 3649 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3713 | 8 | — | 0090-elements-2.js |
| mjLoad | 3727 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3747 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3784 | 7 | — | 0090-elements-2.js |
| showResult | 3791 | 20 | — | 0090-elements-2.js |
| fitLines | 3813 | 27 | — | 0090-elements-2.js |
| mathResult | 3846 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3986 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3987 | 6 | — | 0090-elements-2.js |
| endsOpen | 3994 | 1 | — | 0090-elements-2.js |
| localMessage | 3995 | 13 | — | 0090-elements-2.js |
| sayable | 4016 | 1 | — | 0090-elements-2.js |
| POLE | 4017 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4018 | 1 | — | 0090-elements-2.js |
| typedCall | 4020 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4031 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4044 | 1 | — | 0100-giac-1.js |
| casKind | 4045 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4064 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4076 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4086 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4096 | 10 | — | 0100-giac-1.js |
| casHint | 4108 | 13 | — | 0100-giac-1.js |
| casLoad | 4124 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4128 | 9 | — | 0100-giac-1.js |
| casFailText | 4139 | 1 | — | 0100-giac-1.js |
| casPlain | 4146 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4147 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4152 | 6 | — | 0100-giac-1.js |
| casSame | 4160 | 5 | — | 0100-giac-1.js |
| casNum | 4181 | 6 | — | 0100-giac-1.js |
| casClose | 4189 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4194 | 1 | — | 0100-giac-1.js |
| listOf | 4195 | 1 | — | 0100-giac-1.js |
| casCheck | 4196 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4304 | 5 | — | 0100-giac-1.js |
| casDefinite | 4314 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4366 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4398 | 23 | — | 0100-giac-1.js |
| topSplit | 4422 | 9 | — | 0100-giac-1.js |
| casAngled | 4437 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4443 | 12 | — | 0100-giac-1.js |
| casTry | 4455 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4590 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4609 | 65 | — | 0100-giac-1.js |
| topArgs | 4675 | 10 | — | 0100-giac-1.js |
| engineForm | 4689 | 77 | — | 0100-giac-1.js |
| exactAgain | 4777 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4788 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4825 | 15 | — | 0100-giac-1.js |
| quantityName | 4840 | 1 | — | 0100-giac-1.js |
| dimText | 4842 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4854 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4859 | 25 | — | 0100-giac-1.js |
| showPreview | 4892 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4904 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4905 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4906 | 36 | — | 0100-giac-1.js |
| inchHint | 4945 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4956 | 1 | — | 0100-giac-1.js |
| symbolNote | 4959 | 20 | — | 0100-giac-1.js |
| inchNote | 4979 | 11 | — | 0100-giac-1.js |
| cutMessage | 4991 | 6 | — | 0100-giac-1.js |
| commit | 5009 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5021 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5286 | 1 | — | 0100-giac-1.js |
| keptStale | 5287 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5289 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5293 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5300 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5344 | 19 | — | 0100-giac-1.js |
| releaseKept | 5365 | 31 | kept | 0100-giac-1.js |
| keptCut | 5401 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5449 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5472 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5482 | 16 | — | 0100-giac-1.js |
| definitionMade | 5498 | 27 | — | 0100-giac-1.js |
| setInput | 5525 | 8 | — | 0100-giac-1.js |
| ansResolved | 5539 | 13 | — | 0110-giac-2.js |
| ansAgain | 5557 | 22 | ansLater | 0110-giac-2.js |
| announce | 5602 | 7 | — | 0110-giac-2.js |
| formBoxes | 5635 | 1 | — | 0110-giac-2.js |
| cfRow | 5637 | 1 | — | 0110-giac-2.js |
| cfCol | 5638 | 1 | — | 0110-giac-2.js |
| cfOp | 5639 | 1 | — | 0110-giac-2.js |
| cfBig | 5640 | 1 | — | 0110-giac-2.js |
| cfT | 5641 | 1 | — | 0110-giac-2.js |
| cfLbl | 5642 | 1 | — | 0110-giac-2.js |
| textWidth | 5742 | 1 | — | 0110-giac-2.js |
| cfTeX | 5744 | 1 | — | 0110-giac-2.js |
| renderTeX | 5745 | 4 | — | 0110-giac-2.js |
| scanBox | 5753 | 11 | — | 0110-giac-2.js |
| boxText | 5765 | 5 | — | 0110-giac-2.js |
| isName | 5770 | 1 | — | 0110-giac-2.js |
| asUnknown | 5773 | 5 | — | 0110-giac-2.js |
| formUnknown | 5781 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5783 | 9 | — | 0110-giac-2.js |
| formVar | 5793 | 5 | — | 0110-giac-2.js |
| formValue | 5798 | 10 | — | 0110-giac-2.js |
| eqNames | 5809 | 4 | — | 0110-giac-2.js |
| countEq | 5813 | 1 | — | 0110-giac-2.js |
| formProblems | 5815 | 36 | — | 0110-giac-2.js |
| formMissing | 5852 | 9 | — | 0110-giac-2.js |
| openForm | 5862 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5983 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6045 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6069 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6119 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6123 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6158 | 7 | — | 0110-giac-2.js |
| showCellPos | 6165 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6170 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6198 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6208 | 1 | — | 0110-giac-2.js |
| buildEquations | 6209 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6243 | 2 | — | 0110-giac-2.js |
| removeEquation | 6245 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6256 | 6 | — | 0110-giac-2.js |
| eqSide | 6263 | 5 | — | 0110-giac-2.js |
| solveExpr | 6268 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6282 | 4 | — | 0110-giac-2.js |
| closeForm | 6286 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6298 | 4 | — | 0110-giac-2.js |
| focusBox | 6305 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6314 | 11 | — | 0110-giac-2.js |
| formEnter | 6328 | 17 | — | 0110-giac-2.js |
| formChanged | 6345 | 63 | — | 0110-giac-2.js |
| revealResult | 6412 | 14 | — | 0110-giac-2.js |
| formInsert | 6427 | 17 | — | 0110-giac-2.js |
| formCalculate | 6444 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6477 | 8 | — | 0110-giac-2.js |
| formRestore | 6485 | 8 | — | 0110-giac-2.js |
| formRemember | 6494 | 19 | — | 0110-giac-2.js |
| keepDraft | 6516 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6521 | 5 | — | 0110-giac-2.js |
| formStep | 6527 | 14 | — | 0110-giac-2.js |
| formClear | 6541 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6552 | 23 | — | 0110-giac-2.js |
| matrixCells | 6576 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6586 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6599 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6616 | 11 | — | 0110-giac-2.js |
| pasteValue | 6629 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6637 | 10 | — | 0110-giac-2.js |
| pastedValues | 6648 | 12 | — | 0110-giac-2.js |
| pasteText | 6662 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6668 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6735 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6744 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6773 | 27 | — | 0110-giac-2.js |
| parseBlock | 6800 | 17 | — | 0110-giac-2.js |
| formPaste | 6817 | 42 | — | 0110-giac-2.js |
| splitTop | 6861 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6872 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6915 | 8 | — | 0110-giac-2.js |
| hasX | 6929 | 1 | — | 0110-giac-2.js |
| hasVar | 6930 | 1 | — | 0110-giac-2.js |
| r6 | 6931 | 1 | — | 0110-giac-2.js |
| eqVars | 6932 | 4 | — | 0110-giac-2.js |
| formGraphable | 6936 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6956 | 11 | — | 0110-giac-2.js |
| around | 6967 | 1 | — | 0110-giac-2.js |
| pairText | 6968 | 1 | — | 0110-giac-2.js |
| formGraph | 6969 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7053 | 11 | — | 0120-giac-3.js |
| plotSystem | 7065 | 15 | — | 0120-giac-3.js |
| matrixRows | 7091 | 15 | — | 0120-giac-3.js |
| graphRoute | 7106 | 32 | — | 0120-giac-3.js |
| graphOf | 7138 | 23 | — | 0120-giac-3.js |
| graphLabel | 7162 | 2 | — | 0120-giac-3.js |
| plottable | 7169 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7178 | 1 | — | 0120-giac-3.js |
| beforeClose | 7180 | 4 | — | 0120-giac-3.js |
| selectBox | 7186 | 17 | — | 0120-giac-3.js |
| firstPart | 7205 | 5 | — | 0120-giac-3.js |
| referenceParts | 7221 | 5 | — | 0120-giac-3.js |
| referenceText | 7226 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7227 | 1 | — | 0120-giac-3.js |
| lineRefs | 7228 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7229 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7251 | 16 | — | 0120-giac-3.js |
| rowValue | 7272 | 7 | — | 0120-giac-3.js |
| insertText | 7282 | 7 | — | 0120-giac-3.js |
| wrapValue | 7289 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7303 | 7 | — | 0120-giac-3.js |
| roundHowText | 7311 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7317 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7342 | 4 | — | 0120-giac-3.js |
| halfUlp | 7347 | 5 | — | 0120-giac-3.js |
| keptValue | 7359 | 7 | — | 0120-giac-3.js |
| applyUnc | 7368 | 10 | — | 0120-giac-3.js |
| settlePM | 7382 | 1 | — | 0120-giac-3.js |
| settleUnc | 7387 | 21 | — | 0120-giac-3.js |
| pmRight | 7426 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7427 | 1 | — | 0120-giac-3.js |
| lossKind | 7428 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7443 | 1 | — | 0120-giac-3.js |
| lossFound | 7446 | 17 | — | 0120-giac-3.js |
| settleLoss | 7465 | 31 | — | 0120-giac-3.js |
| lossPreview | 7498 | 6 | — | 0120-giac-3.js |
| decParts | 7506 | 6 | — | 0120-giac-3.js |
| sigDigits | 7513 | 1 | — | 0120-giac-3.js |
| roundSig | 7515 | 12 | — | 0120-giac-3.js |
| decAgree | 7528 | 7 | — | 0120-giac-3.js |
| curPrecision | 7536 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7540 | 1 | — | 0120-giac-3.js |
| ansBack | 7556 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7575 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7578 | 1 | — | 0120-giac-3.js |
| bigTried | 7579 | 1 | — | 0120-giac-3.js |
| hpGet | 7580 | 1 | — | 0120-giac-3.js |
| selUnc | 7584 | 5 | — | 0120-giac-3.js |
| lineUsable | 7590 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7592 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7596 | 5 | — | 0120-giac-3.js |
| refApprox | 7602 | 10 | — | 0120-giac-3.js |
| refineRefs | 7616 | 30 | — | 0120-giac-3.js |
| lineAgain | 7651 | 1 | — | 0120-giac-3.js |
| bigExact | 7652 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7694 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7706 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7712 | 4 | — | 0120-giac-3.js |
| insertResult | 7717 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7755 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7764 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7766 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7772 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7773 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7781 | 1 | — | 0120-giac-3.js |
| renderHistory | 7789 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7828 | 4 | — | 0120-giac-3.js |
| drawOlder | 7832 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7847 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7851 | 12 | — | 0120-giac-3.js |
| historyItem | 7864 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7927 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7953 | 16 | — | 0120-giac-3.js |
| oneItems | 7974 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7975 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7976 | 11 | — | 0120-giac-3.js |
| oneLines | 7987 | 14 | — | 0120-giac-3.js |
| edgeFade | 8003 | 6 | — | 0120-giac-3.js |
| fadeSel | 8013 | 1 | — | 0120-giac-3.js |
| fadesIn | 8014 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8027 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8036 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8062 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8113 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8114 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8122 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8156 | 89 | — | 0120-giac-3.js |
| functionOfX | 8248 | 8 | — | 0120-giac-3.js |
| outerParens | 8257 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8276 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8335 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8345 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8355 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8368 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8372 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8384 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8395 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8398 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8418 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8424 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8425 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8432 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8459 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8479 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8592 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8634 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8823 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8888 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8920 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8940 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10052 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10064 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10087 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10090 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10094 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10111 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10112 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10124 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10135 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10197 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10236 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10351 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10393 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10400 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10401 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10414 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10415 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10416 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10422 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10448 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10456 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10522 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10564 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10573 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10582 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10591 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10601 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10615 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10631 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10636 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10648 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10649 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10650 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10651 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10652 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10656 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10659 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10670 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10671 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10686 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10700 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10701 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10703 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10738 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10754 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10772 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10773 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10784 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10797 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10831 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10845 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10985 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10994 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11011 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11020 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11041 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11047 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11068 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11074 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11084 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11099 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11131 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11136 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11175 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11194 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11238 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11305 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11313 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11333 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11338 | 14 | — | 0160-examples.js |
| runStarter | 11352 | 6 | nextOpts | 0160-examples.js |
| useExample | 11500 | 5 | — | 0160-examples.js |
| openExamples | 11505 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11539 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11574 | 7 | — | 0170-catalogs.js |
| catName | 11618 | 1 | — | 0170-catalogs.js |
| openCatalog | 11737 | 73 | — | 0170-catalogs.js |
| catalogRow | 11810 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11843 | 11 | — | 0170-catalogs.js |
| useItem | 11854 | 5 | — | 0170-catalogs.js |
| unitText | 11896 | 5 | — | 0170-catalogs.js |
| loadSugData | 11901 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11908 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11936 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11952 | 15 | — | 0170-catalogs.js |
| unitsIn | 11969 | 14 | — | 0170-catalogs.js |
| unitNote | 11983 | 1 | — | 0170-catalogs.js |
| conversionChips | 11985 | 13 | — | 0170-catalogs.js |
| nameChips | 12000 | 40 | — | 0170-catalogs.js |
| unitCategory | 12041 | 4 | — | 0170-catalogs.js |
| showSuggest | 12045 | 11 | — | 0170-catalogs.js |
| applySuggest | 12057 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12078 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12118 | 62 | — | 0170-catalogs.js |
| argContext | 12185 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12203 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12238 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12266 | 1 | — | 0180-plot.js |
| topParts | 12268 | 12 | — | 0180-plot.js |
| topEquals | 12281 | 9 | — | 0180-plot.js |
| lineItems | 12293 | 28 | — | 0180-plot.js |
| equal2dKey | 12325 | 1 | — | 0180-plot.js |
| equal2dFor | 12326 | 9 | — | 0180-plot.js |
| plotItems | 12335 | 7 | — | 0180-plot.js |
| itemDefines | 12345 | 1 | — | 0180-plot.js |
| boxKind | 12359 | 1 | — | 0180-plot.js |
| tRange | 12361 | 1 | — | 0180-plot.js |
| sampleCurve | 12363 | 27 | — | 0180-plot.js |
| marchCells | 12392 | 48 | — | 0180-plot.js |
| gridAxis | 12440 | 1 | — | 0180-plot.js |
| computeImplicit | 12442 | 50 | — | 0180-plot.js |
| implicitWindow | 12493 | 8 | — | 0180-plot.js |
| shownExpr | 12504 | 1 | — | 0180-plot.js |
| setItems | 12505 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12545 | 1 | — | 0190-sliders.js |
| sliderLetters | 12547 | 13 | — | 0190-sliders.js |
| withSliders | 12561 | 4 | — | 0190-sliders.js |
| sliderOf | 12568 | 9 | — | 0190-sliders.js |
| sliderSet | 12577 | 5 | — | 0190-sliders.js |
| sliderNum | 12583 | 5 | — | 0190-sliders.js |
| sliderValues | 12588 | 5 | — | 0190-sliders.js |
| sliderShown | 12593 | 1 | — | 0190-sliders.js |
| sliderBox | 12596 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12722 | 22 | — | 0190-sliders.js |
| sliderGif | 12746 | 39 | — | 0190-sliders.js |
| frameWithBand | 12786 | 12 | — | 0190-sliders.js |
| closedCurve | 12800 | 6 | — | 0190-sliders.js |
| selfCrossings | 12812 | 35 | — | 0190-sliders.js |
| crossesItself | 12847 | 38 | — | 0190-sliders.js |
| overlapShare | 12888 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12924 | 1 | — | 0190-sliders.js |
| curveValue | 12925 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12939 | 23 | — | 0190-sliders.js |
| computeCurves | 12962 | 9 | — | 0190-sliders.js |
| curvesBox | 12972 | 8 | — | 0190-sliders.js |
| drawCurves | 12980 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13000 | 10 | — | 0190-sliders.js |
| openPlot | 13010 | 197 | — | 0190-sliders.js |
| openPlotWith | 13215 | 30 | — | 0190-sliders.js |
| askEngine | 13251 | 4 | — | 0190-sliders.js |
| numValue | 13259 | 4 | — | 0190-sliders.js |
| exactText | 13264 | 4 | — | 0190-sliders.js |
| applyPending | 13269 | 45 | — | 0190-sliders.js |
| compute | 13314 | 92 | — | 0190-sliders.js |
| autoView | 13406 | 50 | — | 0190-sliders.js |
| ctlRoom | 13457 | 4 | — | 0190-sliders.js |
| withoutRoom | 13462 | 5 | — | 0190-sliders.js |
| gifRoom | 13468 | 5 | — | 0190-sliders.js |
| niceStep | 13473 | 6 | — | 0190-sliders.js |
| engineNum | 13480 | 3 | — | 0190-sliders.js |
| fmt | 13484 | 7 | — | 0190-sliders.js |
| gridValues | 13493 | 8 | — | 0190-sliders.js |
| viewOk | 13502 | 4 | — | 0190-sliders.js |
| draw | 13506 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13617 | 27 | — | 0190-sliders.js |
| shortValue | 13646 | 10 | — | 0190-sliders.js |
| zoom | 13656 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13687 | 134 | — | 0190-sliders.js |
| showPoint | 13821 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13847 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13896 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13897 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13902 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13918 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13922 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13923 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13938 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13965 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13975 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13996 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14048 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14052 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14053 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14055 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14064 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14075 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14086 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14097 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14121 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14134 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14155 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14169 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14188 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14206 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14208 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14221 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14248 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14250 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14255 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14268 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14276 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14278 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14297 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14320 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14326 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14333 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14352 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14378 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14390 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14403 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14410 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14411 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14413 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14414 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14420 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14437 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14464 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14532 | 56 | — | 0230-area.js |
| syncAreaBox | 14589 | 8 | — | 0230-area.js |
| setAreaOpen | 14599 | 11 | — | 0230-area.js |
| revToggled | 14612 | 11 | — | 0230-area.js |
| revFailed | 14631 | 6 | — | 0230-area.js |
| revLit | 14637 | 1 | — | 0230-area.js |
| revTo3d | 14638 | 25 | — | 0230-area.js |
| revHint | 14665 | 5 | — | 0230-area.js |
| revReady | 14672 | 7 | — | 0230-area.js |
| buildShapes | 14683 | 27 | — | 0230-area.js |
| buildShapes2d | 14710 | 1 | — | 0230-area.js |
| drawShape2d | 14713 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14724 | 19 | — | 0230-area.js |
| areaG | 14743 | 1 | — | 0230-area.js |
| areaTyped | 14747 | 1 | — | 0230-area.js |
| areaPairChanged | 14748 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14815 | 16 | — | 0230-area.js |
| findCrossings | 14833 | 32 | — | 0230-area.js |
| niceNumber | 14867 | 14 | — | 0230-area.js |
| short | 14881 | 1 | — | 0230-area.js |
| numberPart | 14883 | 4 | — | 0230-area.js |
| splitRoots | 14888 | 8 | — | 0230-area.js |
| computeArea | 14899 | 10 | — | 0230-area.js |
| areaKey | 14910 | 4 | — | 0230-area.js |
| showAreaMode | 14914 | 7 | — | 0230-area.js |
| setAreaMode | 14921 | 11 | — | 0230-area.js |
| revealArea | 14933 | 9 | — | 0230-area.js |
| computeAreaOnly | 14943 | 72 | — | 0230-area.js |
| numberPartVec | 15015 | 1 | — | 0230-area.js |
| seriesY | 15018 | 11 | — | 0230-area.js |
| drawArea | 15029 | 88 | — | 0230-area.js |
| fmtK | 15118 | 5 | — | 0230-area.js |
| revState | 15124 | 4 | — | 0230-area.js |
| revUndoable | 15128 | 12 | — | 0230-area.js |
| revRestore | 15140 | 7 | — | 0230-area.js |
| revOpen | 15148 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15167 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15168 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15170 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15175 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15185 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15188 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15201 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15235 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15242 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15250 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15270 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15280 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15284 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15339 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15341 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15479 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15506 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15586 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15730 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15762 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15775 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15791 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15792 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15794 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15806 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15819 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15826 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15830 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15841 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16047 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16064 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16230 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16248 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16251 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16275 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16295 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16302 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16327 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16340 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16406 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16520 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16555 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16568 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16598 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16620 | 1 | — | 0260-volume.js |
| shapeTo3d | 16622 | 7 | — | 0260-volume.js |
| buildVolume3d | 16629 | 143 | — | 0260-volume.js |
| volumeAuto | 16774 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16786 | 6 | — | 0260-volume.js |
| drawSphere | 16794 | 25 | — | 0260-volume.js |
| clearVolume | 16820 | 8 | — | 0260-volume.js |
| setVolumeShade | 16830 | 15 | — | 0260-volume.js |
| solidNow | 16853 | 7 | — | 0260-volume.js |
| showSolidValues | 16860 | 17 | — | 0260-volume.js |
| solidRefresh | 16878 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16883 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16890 | 30 | — | 0260-volume.js |
| volumeSetup | 16921 | 10 | — | 0260-volume.js |
| realRegion | 16941 | 9 | — | 0260-volume.js |
| findRealRegion | 16950 | 58 | — | 0260-volume.js |
| signChanges | 17009 | 9 | — | 0260-volume.js |
| polar | 17018 | 1 | — | 0260-volume.js |
| regionExpr | 17021 | 6 | — | 0260-volume.js |
| regionNumeric | 17029 | 10 | — | 0260-volume.js |
| regionDigits | 17040 | 1 | — | 0260-volume.js |
| regionExact | 17046 | 1 | — | 0260-volume.js |
| regionIntegral | 17049 | 9 | — | 0260-volume.js |
| aboutValue | 17059 | 1 | — | 0260-volume.js |
| computeVolume | 17062 | 32 | — | 0260-volume.js |
| encOffer | 17097 | 9 | — | 0260-volume.js |
| computeSurface | 17108 | 64 | — | 0260-volume.js |
| encD | 17195 | 1 | — | 0260-volume.js |
| encGrid | 17197 | 5 | — | 0260-volume.js |
| encParts | 17203 | 22 | — | 0260-volume.js |
| encEdge | 17227 | 14 | — | 0260-volume.js |
| nearSimples | 17242 | 12 | — | 0260-volume.js |
| nearSimple | 17254 | 1 | — | 0260-volume.js |
| shiftSq | 17256 | 1 | — | 0260-volume.js |
| encValues | 17258 | 1 | — | 0260-volume.js |
| encRound | 17260 | 39 | — | 0260-volume.js |
| encRect | 17301 | 33 | — | 0260-volume.js |
| encSum | 17336 | 28 | — | 0260-volume.js |
| encNumeric | 17366 | 6 | — | 0260-volume.js |
| encText | 17373 | 12 | — | 0260-volume.js |
| encExpr | 17387 | 13 | — | 0260-volume.js |
| encIntegral | 17402 | 20 | — | 0260-volume.js |
| encRegion | 17425 | 34 | — | 0260-volume.js |
| computeEnclosed | 17460 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17550 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17551 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17565 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17582 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17584 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17683 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17755 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17772 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17772 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17774 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17781 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17796 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17804 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17810 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17844 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17854 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17866 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17950 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17956 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17974 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18047 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18049 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18058 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18083 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18114 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18180 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18200 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18213 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18224 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18225 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18231 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18281 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18282 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18288 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18312 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18321 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18352 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18359 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18362 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18369 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18387 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18391 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18414 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18421 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18426 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18427 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18607 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18620 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18670 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18678 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18694 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18728 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18746 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18747 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18754 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18760 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18772 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18777 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18792 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18811 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18832 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18882 | 10 | — | 0290-3d-plot-1.js |
| labText | 18893 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18896 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18897 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18908 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18923 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18928 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18947 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18962 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18991 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18993 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18995 | 1 | — | 0290-3d-plot-1.js |
| digits | 18997 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19007 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19011 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19018 | 29 | — | 0290-3d-plot-1.js |
| digText | 19048 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19057 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19059 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19061 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19065 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19077 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19157 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19166 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19182 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19189 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19358 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19385 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19414 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19435 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19447 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19460 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19473 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19533 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19536 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19565 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19643 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19674 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19716 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19762 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19769 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19775 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19784 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19789 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19795 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19796 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19797 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19801 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19802 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19803 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19811 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19863 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19887 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19944 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19974 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20005 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20029 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20036 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20091 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20098 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20309 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20328 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20371 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20374 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20375 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20377 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20381 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20387 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20502 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20550 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20570 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20705 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20718 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20775 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20896 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21061 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21104 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21304 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21325 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21327 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21338 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21357 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21388 | 1 | — | 0310-3d-plot-3.js |
| pp | 21390 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21393 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21400 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21410 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21417 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21455 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21495 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21503 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21510 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21540 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21542 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21549 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21566 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21580 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21655 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21770 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21840 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21869 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21922 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21947 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22006 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22018 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22270 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22274 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23057 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23070 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23091 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23122 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23342 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23343 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23345 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23354 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23355 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23357 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23360 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23361 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23367 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23378 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23379 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23392 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23425 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23437 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23457 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23480 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23504 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23525 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23540 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23560 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23585 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23595 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23618 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23647 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24171 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24177 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24179 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24198 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24256 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24260 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24266 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24274 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24286 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24488 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24491 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24494 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24495 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24496 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24522 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24529 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24541 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24550 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24570 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24593 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24599 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24603 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24622 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24660 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24704 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24738 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24740 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24741 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24747 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24749 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24761 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24774 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24786 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24797 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24816 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24829 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24851 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24858 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24870 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24875 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24920 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24948 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24963 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25000 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25068 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25279 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25304 | 14 | — | 0380-user-definitions.js |
| noteNames | 25319 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25335 | 26 | — | 0380-user-definitions.js |
| renameDef | 25365 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25374 | 1 | — | 0380-user-definitions.js |
| openDefs | 25375 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25522 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25530 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25549 | 9 | — | 0390-exchange-rates.js |
| openRates | 25558 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25592 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25602 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25603 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25612 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25623 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25633 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25677 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25697 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25708 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25721 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25734 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25735 | 30 | — | 0400-history-search-selection.js |
| selKey | 25770 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25771 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25785 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25809 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25813 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25832 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25840 | 12 | — | 0400-history-search-selection.js |
| selMore | 25852 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25922 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25927 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25938 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25943 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25959 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25968 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25993 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26018 | 12 | — | 0410-memory-keys.js |
| showMemory | 26030 | 6 | — | 0410-memory-keys.js |
| memOp | 26042 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26059 | 3 | — | 0410-memory-keys.js |
| memAdd | 26062 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26112 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26129 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26139 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26145 | 5 | — | 0420-what-is-new.js |
| closeNews | 26152 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26153 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26198 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26221 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26222 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26225 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26236 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26238 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26267 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26277 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26282 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26291 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26341 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26343 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26359 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26368 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26377 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26395 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26417 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26435 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26444 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26461 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26464 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26470 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26479 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26489 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26500 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26523 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26544 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26545 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26559 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26565 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26571 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26586 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26690 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26697 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26725 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26731 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26740 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26747 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26756 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26761 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26766 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26767 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26768 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26777 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26782 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26793 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26800 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26824 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26827 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26844 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26875 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26882 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26885 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26888 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26892 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26903 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26922 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27137 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27155 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27157 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27165 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27168 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27177 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27184 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27191 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27219 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27220 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27224 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27236 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27250 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27312 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27345 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27434 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27447 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27480 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27543 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27545 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27581 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27588 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27590 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27591 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27593 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27593 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27594 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27596 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27598 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27599 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27602 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27606 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27606 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27608 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27609 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27610 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27612 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27614 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27627 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27633 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27636 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27637 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27641 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27702 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27712 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27722 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27825 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27900 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27950 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28023 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28063 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28068 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28074 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28132 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28141 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28161 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28163 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28169 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28215 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28234 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28240 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28246 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28292 | 1 | — | 0450-conversion.js |
| fuelFrom | 28293 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28296 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28315 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28317 | 5 | — | 0460-statistics-1.js |
| statNum | 28323 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28338 | 5 | — | 0460-statistics-1.js |
| statVal | 28347 | 4 | — | 0460-statistics-1.js |
| statPlain | 28359 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28370 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28382 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28394 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28407 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28414 | 4 | — | 0460-statistics-1.js |
| statMedian | 28424 | 1 | — | 0460-statistics-1.js |
| statSum | 28428 | 5 | — | 0460-statistics-1.js |
| statOne | 28434 | 17 | — | 0460-statistics-1.js |
| allSame | 28454 | 1 | — | 0460-statistics-1.js |
| statLine | 28457 | 17 | — | 0460-statistics-1.js |
| statR2 | 28476 | 10 | — | 0460-statistics-1.js |
| statModels | 28487 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28606 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28616 | 14 | — | 0460-statistics-1.js |
| slipKey | 28658 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28660 | 155 | — | 0460-statistics-1.js |
| importDecode | 28830 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28847 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28868 | 7 | — | 0460-statistics-1.js |
| importParse | 28876 | 33 | — | 0460-statistics-1.js |
| importFailText | 28909 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28920 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28935 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29010 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29034 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29040 | 2 | — | 0460-statistics-1.js |
| noteWord | 29043 | 1 | — | 0460-statistics-1.js |
| noteUses | 29045 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29059 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29722 | 9 | — | 0460-statistics-1.js |
| DISTS | 29732 | 7 | — | 0460-statistics-1.js |
| distCheck | 29741 | 7 | — | 0460-statistics-1.js |
| distPdf | 29749 | 14 | — | 0460-statistics-1.js |
| distMoments | 29784 | 7 | — | 0470-statistics-2.js |
| distRange | 29791 | 8 | — | 0470-statistics-2.js |
| distExpr | 29805 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29822 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29865 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29893 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29909 | 8 | — | 0470-statistics-2.js |
| tickNum | 29917 | 1 | — | 0470-statistics-2.js |
| binStep | 29921 | 10 | — | 0470-statistics-2.js |
| statPoly | 29932 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29953 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29955 | 1 | — | 0470-statistics-2.js |
| statsNow | 29961 | 1 | — | 0470-statistics-2.js |
| statsWith | 29968 | 7 | — | 0470-statistics-2.js |
| statOneDec | 29980 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30003 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30017 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30754 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31119 | 1 | — | 0480-tools-1.js |
| toolMatches | 31120 | 6 | — | 0480-tools-1.js |
| toolTexts | 31131 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31144 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31153 | 4 | — | 0480-tools-1.js |
| toolMoment | 31162 | 1 | — | 0480-tools-1.js |
| toolCopy | 31163 | 1 | — | 0480-tools-1.js |
| toolKeep | 31164 | 1 | — | 0480-tools-1.js |
| toolMemo | 31166 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31167 | 1 | — | 0480-tools-1.js |
| itApi | 31168 | 8 | — | 0480-tools-1.js |
| loadCAD | 31177 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31183 | 4 | — | 0480-tools-1.js |
| cadApi | 31187 | 12 | — | 0480-tools-1.js |
| openCAD | 31199 | 4 | — | 0480-tools-1.js |
| pickCad | 31205 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31230 | 8 | — | 0480-tools-1.js |
| cadArrived | 31238 | 26 | — | 0480-tools-1.js |
| loadAR | 31265 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31268 | 4 | — | 0480-tools-1.js |
| arApi | 31274 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31281 | 3 | — | 0480-tools-1.js |
| loadTech | 31287 | 4 | — | 0480-tools-1.js |
| jsonOf | 31291 | 1 | — | 0480-tools-1.js |
| techApi | 31292 | 23 | — | 0480-tools-1.js |
| openTech | 31315 | 3 | — | 0480-tools-1.js |
| addToolLine | 31320 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31333 | 1 | — | 0480-tools-1.js |
| itKindOf | 31338 | 15 | — | 0480-tools-1.js |
| itWork | 31353 | 4 | — | 0480-tools-1.js |
| itPreview | 31358 | 8 | — | 0480-tools-1.js |
| itCommit | 31367 | 8 | — | 0480-tools-1.js |
| updateItBand | 31378 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31394 | 3 | — | 0480-tools-1.js |
| useTool | 31397 | 11 | — | 0480-tools-1.js |
| toolRow | 31408 | 5 | — | 0480-tools-1.js |
| openTools | 31413 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31456 | 2 | — | 0480-tools-1.js |
| PV | 31459 | 23 | — | 0480-tools-1.js |
| PHYS | 31484 | 144 | — | 0480-tools-1.js |
| sigDigits | 31629 | 8 | — | 0480-tools-1.js |
| sigRound | 31639 | 13 | — | 0480-tools-1.js |
| unitShow | 31653 | 1 | — | 0480-tools-1.js |
| supNum | 31654 | 1 | — | 0480-tools-1.js |
| unitDim | 31657 | 8 | — | 0480-tools-1.js |
| physValue | 31667 | 11 | — | 0480-tools-1.js |
| physParse | 31679 | 6 | — | 0480-tools-1.js |
| physSolve | 31686 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31726 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31925 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31926 | 1 | — | 0480-tools-1.js |
| prRng | 31929 | 5 | — | 0480-tools-1.js |
| prGcd | 31934 | 1 | — | 0480-tools-1.js |
| prQ | 31935 | 1 | — | 0480-tools-1.js |
| prQtext | 31936 | 1 | — | 0480-tools-1.js |
| prPoly | 31939 | 9 | — | 0480-tools-1.js |
| prMake | 31949 | 75 | — | 0480-tools-1.js |
| prSteps | 32025 | 1 | — | 0480-tools-1.js |
| prAsk | 32026 | 6 | — | 0480-tools-1.js |
| prAnswer | 32033 | 8 | — | 0480-tools-1.js |
| prParts | 32042 | 7 | — | 0480-tools-1.js |
| prJudge | 32050 | 23 | — | 0480-tools-1.js |
| prHint | 32074 | 11 | — | 0480-tools-1.js |
| prRedo | 32085 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32086 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32087 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32091 | 2 | — | 0480-tools-1.js |
| prIsIT | 32093 | 1 | — | 0480-tools-1.js |
| prSub | 32094 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32095 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32096 | 76 | — | 0480-tools-1.js |
| prAskIT | 32172 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32198 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32210 | 18 | — | 0480-tools-1.js |
| prHintIT | 32229 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32257 | 32 | — | 0480-tools-1.js |
| itGoName | 32405 | 6 | — | 0490-tools-2.js |
| itGo | 32411 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32416 | 23 | — | 0490-tools-2.js |
| openITIndex | 32439 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32453 | 13 | — | 0490-tools-2.js |
| prPrint | 32466 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32476 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32586 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32670 | 1 | — | 0490-tools-2.js |
| cardOf | 32679 | 1 | — | 0490-tools-2.js |
| levelName | 32680 | 1 | — | 0490-tools-2.js |
| openLearn | 32681 | 30 | — | 0490-tools-2.js |
| cardGraph | 32712 | 34 | — | 0490-tools-2.js |
| cardExample | 32749 | 18 | — | 0490-tools-2.js |
| cardSection | 32767 | 1 | — | 0490-tools-2.js |
| symLearned | 32784 | 1 | — | 0490-tools-2.js |
| symDictInto | 32785 | 26 | — | 0490-tools-2.js |
| symExample | 32813 | 5 | — | 0490-tools-2.js |
| symSlider | 32819 | 25 | — | 0490-tools-2.js |
| openSymCard | 32845 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32872 | 33 | — | 0490-tools-2.js |
| openCard | 32906 | 34 | — | 0490-tools-2.js |
| autoArgs | 32941 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32951 | 27 | — | 0490-tools-2.js |
| keyWhere | 32982 | 8 | — | 0490-tools-2.js |
| howShown | 32990 | 1 | — | 0490-tools-2.js |
| howGo | 32991 | 1 | — | 0490-tools-2.js |
| howRow | 32992 | 9 | — | 0490-tools-2.js |
| cardForLine | 33002 | 24 | — | 0490-tools-2.js |
| cardKeys | 33027 | 1 | — | 0490-tools-2.js |
| cardHow | 33032 | 7 | — | 0490-tools-2.js |
| lsE | 33040 | 1 | — | 0490-tools-2.js |
| lsS | 33041 | 1 | — | 0490-tools-2.js |
| lessonFill | 33052 | 10 | — | 0490-tools-2.js |
| prHow | 33063 | 1 | — | 0490-tools-2.js |
| unitSheet | 33066 | 10 | — | 0490-tools-2.js |
| newestLine | 33079 | 1 | — | 0490-tools-2.js |
| openToolId | 33080 | 1 | — | 0490-tools-2.js |
| open3dTry | 33081 | 7 | — | 0490-tools-2.js |
| needLine | 33088 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33089 | 36 | — | 0490-tools-2.js |
| openAppCard | 33125 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33144 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33149 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33157 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33169 | 8 | — | 0500-lists.js |
| openLists | 33177 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33187 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33246 | 2 | — | 0510-result-actions.js |
| copyActs | 33248 | 1 | — | 0510-result-actions.js |
| valueSheet | 33249 | 6 | — | 0510-result-actions.js |
| resultSheet | 33257 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33271 | 7 | — | 0510-result-actions.js |
| keepResult | 33283 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33450 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33652 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33688 | 10 | — | 0520-settings.js |
| fitBar | 33702 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33713 | 10 | — | 0520-settings.js |
| precisionSheet | 33724 | 14 | — | 0520-settings.js |
| cycle | 33738 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33764 | 5 | — | 0530-about.js |
| shareApp | 33770 | 6 | — | 0530-about.js |
| sendFeedback | 33778 | 9 | — | 0530-about.js |
| openAbout | 33787 | 51 | — | 0530-about.js |
| loadLicenses | 33839 | 10 | — | 0530-about.js |
| openLicenses | 33849 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33879 | 1 | — | 0540-pro.js |
| proPrompt | 33885 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33922 | 5 | — | 0540-pro.js |
| openTerms | 33930 | 1 | — | 0540-pro.js |
| cautionLine | 33936 | 4 | — | 0540-pro.js |
| joinSentences | 33941 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33946 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33958 | 1 | — | 0540-pro.js |
| PRO_LINE | 33960 | 24 | — | 0540-pro.js |
| PRO_INFO | 33985 | 32 | — | 0540-pro.js |
| proFeatures | 34021 | 7 | — | 0540-pro.js |
| proIco | 34051 | 6 | — | 0540-pro.js |
| freeFeatures | 34058 | 6 | — | 0540-pro.js |
| openPro | 34064 | 7 | — | 0540-pro.js |
| proStrip | 34075 | 18 | — | 0540-pro.js |
| fillPro | 34093 | 78 | — | 0540-pro.js |
| buyPro | 34171 | 4 | — | 0540-pro.js |
| restorePro | 34175 | 5 | — | 0540-pro.js |
| proChanged | 34181 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34197 | 30 | — | 0550-export.js |
| plainNumber | 34232 | 10 | — | 0550-export.js |
| clearHistImport | 34250 | 4 | histImport | 0550-export.js |
| importHistory | 34254 | 6 | histImport | 0550-export.js |
| csvContext | 34275 | 6 | — | 0550-export.js |
| readContext | 34281 | 13 | — | 0550-export.js |
| mapSnapshot | 34294 | 1 | — | 0550-export.js |
| fitFormOk | 34299 | 1 | — | 0550-export.js |
| histArith | 34305 | 28 | — | 0550-export.js |
| histValueOk | 34333 | 1 | — | 0550-export.js |
| histDec | 34341 | 1 | — | 0550-export.js |
| histKindCell | 34349 | 1 | — | 0550-export.js |
| histValueCell | 34356 | 1 | — | 0550-export.js |
| histSolFits | 34359 | 9 | — | 0550-export.js |
| histValueFits | 34371 | 21 | — | 0550-export.js |
| histToolFromFile | 34396 | 15 | — | 0550-export.js |
| histKeyExpr | 34412 | 1 | — | 0550-export.js |
| histFromComma | 34414 | 7 | — | 0550-export.js |
| histFromFile | 34425 | 6 | — | 0550-export.js |
| histExprFromFile | 34434 | 4 | — | 0550-export.js |
| histMinute | 34440 | 1 | — | 0550-export.js |
| histFileSame | 34453 | 24 | — | 0550-export.js |
| histAnswerKey | 34480 | 6 | — | 0550-export.js |
| histSameLine | 34486 | 13 | — | 0550-export.js |
| histMergeOk | 34502 | 1 | — | 0550-export.js |
| renumberRead | 34507 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34522 | 6 | — | 0550-export.js |
| parseHistoryFile | 34529 | 91 | — | 0550-export.js |
| histLoss | 34633 | 1 | — | 0550-export.js |
| histCsvKey | 34634 | 1 | — | 0550-export.js |
| readHistoryFile | 34643 | 85 | histPinned | 0550-export.js |
| historyFileText | 34732 | 1 | — | 0550-export.js |
| exportHistory | 34735 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34766 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34771 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34779 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34789 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34795 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34804 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34822 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34852 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34875 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34882 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34917 | 7 | — | 0570-back-pause.js |
| resetKeys | 34928 | 5 | — | 0570-back-pause.js |
| resetSheet | 34933 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34958 | 12 | — | 0570-back-pause.js |
| undoReady | 34972 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34976 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34978 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34981 | 7 | — | 0570-back-pause.js |
| resetAll | 34988 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35018 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35024 | 10 | — | 0570-back-pause.js |
| resetUndo | 35034 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35094 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35103 | 4 | — | 0570-back-pause.js |
| plainObj | 35107 | 1 | — | 0570-back-pause.js |
| keptInner | 35109 | 1 | — | 0570-back-pause.js |
| nameOk | 35111 | 1 | — | 0570-back-pause.js |
| textOk | 35112 | 1 | — | 0570-back-pause.js |
| defVarOk | 35113 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35114 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35117 | 2 | — | 0570-back-pause.js |
| backupValue | 35120 | 53 | — | 0570-back-pause.js |
| backupCheck | 35176 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35225 | 4 | — | 0570-back-pause.js |
| utf8Size | 35250 | 10 | — | 0570-back-pause.js |
| megabytes | 35260 | 1 | — | 0570-back-pause.js |
| groupedInt | 35261 | 1 | — | 0570-back-pause.js |
| backupOver | 35263 | 35 | — | 0570-back-pause.js |
| backupData | 35299 | 23 | — | 0570-back-pause.js |
| backupExport | 35322 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35359 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35373 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35391 | 13 | — | 0570-back-pause.js |
| backupArrived | 35405 | 7 | — | 0570-back-pause.js |
| backupSheet | 35413 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35443 | 12 | — | 0570-back-pause.js |
| backupApply | 35455 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35503 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35504 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35537 | 3 | — | 0580-boot.js |
| activeSkin | 35540 | 1 | — | 0580-boot.js |
| skinFace | 35542 | 6 | — | 0580-boot.js |
| openSettingAt | 35549 | 8 | — | 0580-boot.js |
| openThemes | 35558 | 5 | — | 0580-boot.js |
| closeSkinTip | 35568 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35569 | 21 | skinTip | 0580-boot.js |
| tellBars | 35593 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35603 | 7 | — | 0580-boot.js |
| addKeyHint | 35611 | 4 | — | 0580-boot.js |
| syncKeyHints | 35615 | 6 | — | 0580-boot.js |
| fitKeyHints | 35623 | 13 | — | 0580-boot.js |
| applyTheme | 35637 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35668 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35692 | 20 | — | 0580-boot.js |
| chooseLanguage | 35715 | 5 | — | 0580-boot.js |
| langAutoLabel | 35721 | 5 | — | 0580-boot.js |
| langAutoNote | 35726 | 1 | — | 0580-boot.js |
| setLanguage | 35727 | 25 | — | 0580-boot.js |
| boot | 35776 | 28 | — | 0580-boot.js |
| startupMark | 35809 | 8 | — | 0580-boot.js |
| startEngine | 35817 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
