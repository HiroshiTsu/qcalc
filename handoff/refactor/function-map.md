# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,889、ページの関数の一番上の関数 1,564、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22265 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30012 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29058 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23638 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22009 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5021 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26913 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25059 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15832 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33442 | 202 | settings | 0520-settings.js |
| openPlot | 13001 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21095 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24277 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31718 | 191 | tools | 0480-tools-1.js |
| openWhole | 8624 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18418 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20089 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19180 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16055 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20887 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30746 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28659 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25366 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31476 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16620 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15577 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10836 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15332 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13678 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20561 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10984 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1485 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2475 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27143 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1383 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10357 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1492 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1981 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2216 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25539 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7778 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2440 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25667 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28932 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1489 | 45 | 2 | keepLine, releaseKept |
| histSel | 1465 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1494 | 7 | 2 | liveCell, liveCellOff |
| page | 1776 | 7 | 2 | setPage, settingsChanged |
| sugData | 11861 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35517 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1465 | 4 | 2 | closeNews, showNews |
| memory | 1467 | 4 | 2 | memAdd, memOp |
| fromBand | 1495 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 4998 | 3 | 2 | commit, commitWork |
| stopping | 4998 | 3 | 2 | commit, commitWork |
| skinTip | 35582 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1465 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1494 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1565 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1493 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4998 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11323 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11861 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34264 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26358 | 4 | 1 | digitsMark |
| histReveal | 1498 | 3 | 1 | revealHistLine |
| pinch | 1625 | 3 | 1 | bindPinch |
| engineName | 33771 | 3 | 1 | startEngine |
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
| expandHistRefs | 7251 | 18 | — | 0120-giac-3.js |
| insertText | 7272 | 7 | — | 0120-giac-3.js |
| wrapValue | 7279 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7293 | 7 | — | 0120-giac-3.js |
| roundHowText | 7301 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7307 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7332 | 4 | — | 0120-giac-3.js |
| halfUlp | 7337 | 5 | — | 0120-giac-3.js |
| keptValue | 7349 | 7 | — | 0120-giac-3.js |
| applyUnc | 7358 | 10 | — | 0120-giac-3.js |
| settlePM | 7372 | 1 | — | 0120-giac-3.js |
| settleUnc | 7377 | 21 | — | 0120-giac-3.js |
| pmRight | 7416 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7417 | 1 | — | 0120-giac-3.js |
| lossKind | 7418 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7433 | 1 | — | 0120-giac-3.js |
| lossFound | 7436 | 17 | — | 0120-giac-3.js |
| settleLoss | 7455 | 31 | — | 0120-giac-3.js |
| lossPreview | 7488 | 6 | — | 0120-giac-3.js |
| decParts | 7496 | 6 | — | 0120-giac-3.js |
| sigDigits | 7503 | 1 | — | 0120-giac-3.js |
| roundSig | 7505 | 12 | — | 0120-giac-3.js |
| decAgree | 7518 | 7 | — | 0120-giac-3.js |
| curPrecision | 7526 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7530 | 1 | — | 0120-giac-3.js |
| ansBack | 7546 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7565 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7568 | 1 | — | 0120-giac-3.js |
| bigTried | 7569 | 1 | — | 0120-giac-3.js |
| hpGet | 7570 | 1 | — | 0120-giac-3.js |
| selUnc | 7574 | 5 | — | 0120-giac-3.js |
| lineUsable | 7580 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7582 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7586 | 5 | — | 0120-giac-3.js |
| refApprox | 7592 | 10 | — | 0120-giac-3.js |
| refineRefs | 7606 | 30 | — | 0120-giac-3.js |
| lineAgain | 7641 | 1 | — | 0120-giac-3.js |
| bigExact | 7642 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7684 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7696 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7702 | 4 | — | 0120-giac-3.js |
| insertResult | 7707 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7745 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7754 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7756 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7762 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7763 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7771 | 1 | — | 0120-giac-3.js |
| renderHistory | 7779 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7818 | 4 | — | 0120-giac-3.js |
| drawOlder | 7822 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7837 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7841 | 12 | — | 0120-giac-3.js |
| historyItem | 7854 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7917 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7943 | 16 | — | 0120-giac-3.js |
| oneItems | 7964 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7965 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7966 | 11 | — | 0120-giac-3.js |
| oneLines | 7977 | 14 | — | 0120-giac-3.js |
| edgeFade | 7993 | 6 | — | 0120-giac-3.js |
| fadeSel | 8003 | 1 | — | 0120-giac-3.js |
| fadesIn | 8004 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8017 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8026 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8052 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8103 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8104 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8112 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8146 | 89 | — | 0120-giac-3.js |
| functionOfX | 8238 | 8 | — | 0120-giac-3.js |
| outerParens | 8247 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8266 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8325 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8335 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8345 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8358 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8362 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8374 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8385 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8388 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8408 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8414 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8415 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8422 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8449 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8469 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8582 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8624 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8813 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8878 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8910 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8930 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10042 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10054 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10077 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10080 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10084 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10101 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10102 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10114 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10125 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10187 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10226 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10341 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10383 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10390 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10391 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10404 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10405 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10406 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10412 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10438 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10446 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10512 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10554 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10563 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10572 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10581 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10591 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10605 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10621 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10626 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10638 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10639 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10640 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10641 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10642 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10646 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10649 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10660 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10661 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10676 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10691 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10692 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10694 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10729 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10745 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10763 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10764 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10775 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10788 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10822 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10836 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10976 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10985 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11002 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11011 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11032 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11038 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11059 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11065 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11075 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11090 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11122 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11127 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11166 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11185 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11229 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11296 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11304 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11324 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11329 | 14 | — | 0160-examples.js |
| runStarter | 11343 | 6 | nextOpts | 0160-examples.js |
| useExample | 11491 | 5 | — | 0160-examples.js |
| openExamples | 11496 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11530 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11565 | 7 | — | 0170-catalogs.js |
| catName | 11609 | 1 | — | 0170-catalogs.js |
| openCatalog | 11728 | 73 | — | 0170-catalogs.js |
| catalogRow | 11801 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11834 | 11 | — | 0170-catalogs.js |
| useItem | 11845 | 5 | — | 0170-catalogs.js |
| unitText | 11887 | 5 | — | 0170-catalogs.js |
| loadSugData | 11892 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11899 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11927 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11943 | 15 | — | 0170-catalogs.js |
| unitsIn | 11960 | 14 | — | 0170-catalogs.js |
| unitNote | 11974 | 1 | — | 0170-catalogs.js |
| conversionChips | 11976 | 13 | — | 0170-catalogs.js |
| nameChips | 11991 | 40 | — | 0170-catalogs.js |
| unitCategory | 12032 | 4 | — | 0170-catalogs.js |
| showSuggest | 12036 | 11 | — | 0170-catalogs.js |
| applySuggest | 12048 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12069 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12109 | 62 | — | 0170-catalogs.js |
| argContext | 12176 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12194 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12229 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12257 | 1 | — | 0180-plot.js |
| topParts | 12259 | 12 | — | 0180-plot.js |
| topEquals | 12272 | 9 | — | 0180-plot.js |
| lineItems | 12284 | 28 | — | 0180-plot.js |
| equal2dKey | 12316 | 1 | — | 0180-plot.js |
| equal2dFor | 12317 | 9 | — | 0180-plot.js |
| plotItems | 12326 | 7 | — | 0180-plot.js |
| itemDefines | 12336 | 1 | — | 0180-plot.js |
| boxKind | 12350 | 1 | — | 0180-plot.js |
| tRange | 12352 | 1 | — | 0180-plot.js |
| sampleCurve | 12354 | 27 | — | 0180-plot.js |
| marchCells | 12383 | 48 | — | 0180-plot.js |
| gridAxis | 12431 | 1 | — | 0180-plot.js |
| computeImplicit | 12433 | 50 | — | 0180-plot.js |
| implicitWindow | 12484 | 8 | — | 0180-plot.js |
| shownExpr | 12495 | 1 | — | 0180-plot.js |
| setItems | 12496 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12536 | 1 | — | 0190-sliders.js |
| sliderLetters | 12538 | 13 | — | 0190-sliders.js |
| withSliders | 12552 | 4 | — | 0190-sliders.js |
| sliderOf | 12559 | 9 | — | 0190-sliders.js |
| sliderSet | 12568 | 5 | — | 0190-sliders.js |
| sliderNum | 12574 | 5 | — | 0190-sliders.js |
| sliderValues | 12579 | 5 | — | 0190-sliders.js |
| sliderShown | 12584 | 1 | — | 0190-sliders.js |
| sliderBox | 12587 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12713 | 22 | — | 0190-sliders.js |
| sliderGif | 12737 | 39 | — | 0190-sliders.js |
| frameWithBand | 12777 | 12 | — | 0190-sliders.js |
| closedCurve | 12791 | 6 | — | 0190-sliders.js |
| selfCrossings | 12803 | 35 | — | 0190-sliders.js |
| crossesItself | 12838 | 38 | — | 0190-sliders.js |
| overlapShare | 12879 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12915 | 1 | — | 0190-sliders.js |
| curveValue | 12916 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12930 | 23 | — | 0190-sliders.js |
| computeCurves | 12953 | 9 | — | 0190-sliders.js |
| curvesBox | 12963 | 8 | — | 0190-sliders.js |
| drawCurves | 12971 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12991 | 10 | — | 0190-sliders.js |
| openPlot | 13001 | 197 | — | 0190-sliders.js |
| openPlotWith | 13206 | 30 | — | 0190-sliders.js |
| askEngine | 13242 | 4 | — | 0190-sliders.js |
| numValue | 13250 | 4 | — | 0190-sliders.js |
| exactText | 13255 | 4 | — | 0190-sliders.js |
| applyPending | 13260 | 45 | — | 0190-sliders.js |
| compute | 13305 | 92 | — | 0190-sliders.js |
| autoView | 13397 | 50 | — | 0190-sliders.js |
| ctlRoom | 13448 | 4 | — | 0190-sliders.js |
| withoutRoom | 13453 | 5 | — | 0190-sliders.js |
| gifRoom | 13459 | 5 | — | 0190-sliders.js |
| niceStep | 13464 | 6 | — | 0190-sliders.js |
| engineNum | 13471 | 3 | — | 0190-sliders.js |
| fmt | 13475 | 7 | — | 0190-sliders.js |
| gridValues | 13484 | 8 | — | 0190-sliders.js |
| viewOk | 13493 | 4 | — | 0190-sliders.js |
| draw | 13497 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13608 | 27 | — | 0190-sliders.js |
| shortValue | 13637 | 10 | — | 0190-sliders.js |
| zoom | 13647 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13678 | 134 | — | 0190-sliders.js |
| showPoint | 13812 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13838 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13887 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13888 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13893 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13909 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13913 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13914 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13929 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13956 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13966 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13987 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14039 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14044 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14046 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14055 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14066 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14077 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14088 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14112 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14125 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14146 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14153 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14160 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14179 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14197 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14199 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14212 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14239 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14241 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14246 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14259 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14267 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14269 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14288 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14311 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14317 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14324 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14343 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14369 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14381 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14394 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14401 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14402 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14404 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14405 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14411 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14428 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14455 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14523 | 56 | — | 0230-area.js |
| syncAreaBox | 14580 | 8 | — | 0230-area.js |
| setAreaOpen | 14590 | 11 | — | 0230-area.js |
| revToggled | 14603 | 11 | — | 0230-area.js |
| revFailed | 14622 | 6 | — | 0230-area.js |
| revLit | 14628 | 1 | — | 0230-area.js |
| revTo3d | 14629 | 25 | — | 0230-area.js |
| revHint | 14656 | 5 | — | 0230-area.js |
| revReady | 14663 | 7 | — | 0230-area.js |
| buildShapes | 14674 | 27 | — | 0230-area.js |
| buildShapes2d | 14701 | 1 | — | 0230-area.js |
| drawShape2d | 14704 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14715 | 19 | — | 0230-area.js |
| areaG | 14734 | 1 | — | 0230-area.js |
| areaTyped | 14738 | 1 | — | 0230-area.js |
| areaPairChanged | 14739 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14806 | 16 | — | 0230-area.js |
| findCrossings | 14824 | 32 | — | 0230-area.js |
| niceNumber | 14858 | 14 | — | 0230-area.js |
| short | 14872 | 1 | — | 0230-area.js |
| numberPart | 14874 | 4 | — | 0230-area.js |
| splitRoots | 14879 | 8 | — | 0230-area.js |
| computeArea | 14890 | 10 | — | 0230-area.js |
| areaKey | 14901 | 4 | — | 0230-area.js |
| showAreaMode | 14905 | 7 | — | 0230-area.js |
| setAreaMode | 14912 | 11 | — | 0230-area.js |
| revealArea | 14924 | 9 | — | 0230-area.js |
| computeAreaOnly | 14934 | 72 | — | 0230-area.js |
| numberPartVec | 15006 | 1 | — | 0230-area.js |
| seriesY | 15009 | 11 | — | 0230-area.js |
| drawArea | 15020 | 88 | — | 0230-area.js |
| fmtK | 15109 | 5 | — | 0230-area.js |
| revState | 15115 | 4 | — | 0230-area.js |
| revUndoable | 15119 | 12 | — | 0230-area.js |
| revRestore | 15131 | 7 | — | 0230-area.js |
| revOpen | 15139 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15158 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15159 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15161 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15166 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15176 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15179 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15192 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15226 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15233 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15241 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15261 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15271 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15275 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15330 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15332 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15470 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15497 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15577 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15721 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15753 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15766 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15782 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15783 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15785 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15797 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15810 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15817 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15821 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15832 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16038 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16055 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16221 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16239 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16242 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16266 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16286 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16293 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16318 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16331 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16397 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16511 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16546 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16559 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16589 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16611 | 1 | — | 0260-volume.js |
| shapeTo3d | 16613 | 7 | — | 0260-volume.js |
| buildVolume3d | 16620 | 143 | — | 0260-volume.js |
| volumeAuto | 16765 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16777 | 6 | — | 0260-volume.js |
| drawSphere | 16785 | 25 | — | 0260-volume.js |
| clearVolume | 16811 | 8 | — | 0260-volume.js |
| setVolumeShade | 16821 | 15 | — | 0260-volume.js |
| solidNow | 16844 | 7 | — | 0260-volume.js |
| showSolidValues | 16851 | 17 | — | 0260-volume.js |
| solidRefresh | 16869 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16874 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16881 | 30 | — | 0260-volume.js |
| volumeSetup | 16912 | 10 | — | 0260-volume.js |
| realRegion | 16932 | 9 | — | 0260-volume.js |
| findRealRegion | 16941 | 58 | — | 0260-volume.js |
| signChanges | 17000 | 9 | — | 0260-volume.js |
| polar | 17009 | 1 | — | 0260-volume.js |
| regionExpr | 17012 | 6 | — | 0260-volume.js |
| regionNumeric | 17020 | 10 | — | 0260-volume.js |
| regionDigits | 17031 | 1 | — | 0260-volume.js |
| regionExact | 17037 | 1 | — | 0260-volume.js |
| regionIntegral | 17040 | 9 | — | 0260-volume.js |
| aboutValue | 17050 | 1 | — | 0260-volume.js |
| computeVolume | 17053 | 32 | — | 0260-volume.js |
| encOffer | 17088 | 9 | — | 0260-volume.js |
| computeSurface | 17099 | 64 | — | 0260-volume.js |
| encD | 17186 | 1 | — | 0260-volume.js |
| encGrid | 17188 | 5 | — | 0260-volume.js |
| encParts | 17194 | 22 | — | 0260-volume.js |
| encEdge | 17218 | 14 | — | 0260-volume.js |
| nearSimples | 17233 | 12 | — | 0260-volume.js |
| nearSimple | 17245 | 1 | — | 0260-volume.js |
| shiftSq | 17247 | 1 | — | 0260-volume.js |
| encValues | 17249 | 1 | — | 0260-volume.js |
| encRound | 17251 | 39 | — | 0260-volume.js |
| encRect | 17292 | 33 | — | 0260-volume.js |
| encSum | 17327 | 28 | — | 0260-volume.js |
| encNumeric | 17357 | 6 | — | 0260-volume.js |
| encText | 17364 | 12 | — | 0260-volume.js |
| encExpr | 17378 | 13 | — | 0260-volume.js |
| encIntegral | 17393 | 20 | — | 0260-volume.js |
| encRegion | 17416 | 34 | — | 0260-volume.js |
| computeEnclosed | 17451 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17541 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17542 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17556 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17573 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17575 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17674 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17746 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17763 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17763 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17765 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17772 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17787 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17795 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17801 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17835 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17845 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17857 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17941 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17947 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17965 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18038 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18040 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18049 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18074 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18105 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18171 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18191 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18204 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18215 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18216 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18222 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18272 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18273 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18279 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18303 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18312 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18343 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18350 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18353 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18360 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18378 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18382 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18405 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18412 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18417 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18418 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18598 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18611 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18661 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18669 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18685 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18719 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18737 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18738 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18745 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18751 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18763 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18768 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18783 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18802 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18823 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18873 | 10 | — | 0290-3d-plot-1.js |
| labText | 18884 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18887 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18888 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18899 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18914 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18919 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18938 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18953 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18982 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18984 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18986 | 1 | — | 0290-3d-plot-1.js |
| digits | 18988 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18998 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19002 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19009 | 29 | — | 0290-3d-plot-1.js |
| digText | 19039 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19048 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19050 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19052 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19056 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19068 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19148 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19157 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19173 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19180 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19349 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19376 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19405 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19426 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19438 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19451 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19464 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19524 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19527 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19556 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19634 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19665 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19707 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19753 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19760 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19766 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19775 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19780 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19786 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19787 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19788 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19792 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19793 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19794 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19802 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19854 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19878 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19935 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19965 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19996 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20020 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20027 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20082 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20089 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20300 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20319 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20362 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20365 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20366 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20368 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20372 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20378 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20493 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20541 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20561 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20696 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20709 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20766 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20887 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21052 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21095 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21295 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21316 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21318 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21329 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21348 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21379 | 1 | — | 0310-3d-plot-3.js |
| pp | 21381 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21384 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21391 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21401 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21408 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21446 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21486 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21494 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21501 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21531 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21533 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21540 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21557 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21571 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21646 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21761 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21831 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21860 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21913 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21938 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21997 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22009 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22261 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22265 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23048 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23061 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23082 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23113 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23333 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23334 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23336 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23345 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23346 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23348 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23351 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23352 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23358 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23369 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23370 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23383 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23416 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23428 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23448 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23471 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23495 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23516 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23531 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23551 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23576 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23586 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23609 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23638 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24162 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24168 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24170 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24189 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24247 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24251 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24257 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24265 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24277 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24479 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24482 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24485 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24486 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24487 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24513 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24520 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24532 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24541 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24561 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24584 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24590 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24594 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24613 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24651 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24695 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24729 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24731 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24732 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24738 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24740 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24752 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24765 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24777 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24788 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24807 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24820 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24842 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24849 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24861 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24866 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24911 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24939 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24954 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24991 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25059 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25270 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25295 | 14 | — | 0380-user-definitions.js |
| noteNames | 25310 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25326 | 26 | — | 0380-user-definitions.js |
| renameDef | 25356 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25365 | 1 | — | 0380-user-definitions.js |
| openDefs | 25366 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25513 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25521 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25540 | 9 | — | 0390-exchange-rates.js |
| openRates | 25549 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25583 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25593 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25594 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25603 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25614 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25624 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25668 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25688 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25699 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25712 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25725 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25726 | 30 | — | 0400-history-search-selection.js |
| selKey | 25761 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25762 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25776 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25800 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25804 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25823 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25831 | 12 | — | 0400-history-search-selection.js |
| selMore | 25843 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25913 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25918 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25929 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25934 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25950 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25959 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25984 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26009 | 12 | — | 0410-memory-keys.js |
| showMemory | 26021 | 6 | — | 0410-memory-keys.js |
| memOp | 26033 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26050 | 3 | — | 0410-memory-keys.js |
| memAdd | 26053 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26103 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26120 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26130 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26136 | 5 | — | 0420-what-is-new.js |
| closeNews | 26143 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26144 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26189 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26212 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26213 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26216 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26227 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26229 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26258 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26268 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26273 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26282 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26332 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26334 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26350 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26359 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26368 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26386 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26408 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26426 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26435 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26452 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26455 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26461 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26470 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26480 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26491 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26514 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26535 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26536 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26550 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26556 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26562 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26577 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26681 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26688 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26716 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26722 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26731 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26738 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26747 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26752 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26757 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26758 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26759 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26768 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26773 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26784 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26791 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26815 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26818 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26835 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26866 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26873 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26876 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26879 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26883 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26894 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26913 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27128 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27146 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27148 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27156 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27159 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27168 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27175 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27182 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27210 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27211 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27215 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27227 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27241 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27303 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27336 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27425 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27438 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27471 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27534 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27536 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27572 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27579 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27581 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27582 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27584 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27584 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27585 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27587 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27589 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27590 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27593 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27597 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27597 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27599 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27600 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27601 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27603 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27605 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27618 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27624 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27627 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27628 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27632 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27693 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27703 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27713 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27816 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27891 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27941 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28014 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28054 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28059 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28065 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28123 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28132 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28152 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28153 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28156 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28160 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28206 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28225 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28231 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28237 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28283 | 1 | — | 0450-conversion.js |
| fuelFrom | 28284 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28287 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28306 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28308 | 5 | — | 0460-statistics-1.js |
| statNum | 28314 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28329 | 5 | — | 0460-statistics-1.js |
| statVal | 28338 | 4 | — | 0460-statistics-1.js |
| statPlain | 28349 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28370 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28382 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28393 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28406 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28413 | 4 | — | 0460-statistics-1.js |
| statMedian | 28423 | 1 | — | 0460-statistics-1.js |
| statSum | 28427 | 5 | — | 0460-statistics-1.js |
| statOne | 28433 | 17 | — | 0460-statistics-1.js |
| allSame | 28453 | 1 | — | 0460-statistics-1.js |
| statLine | 28456 | 17 | — | 0460-statistics-1.js |
| statR2 | 28475 | 10 | — | 0460-statistics-1.js |
| statModels | 28486 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28605 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28615 | 14 | — | 0460-statistics-1.js |
| slipKey | 28657 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28659 | 155 | — | 0460-statistics-1.js |
| importDecode | 28829 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28846 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28867 | 7 | — | 0460-statistics-1.js |
| importParse | 28875 | 33 | — | 0460-statistics-1.js |
| importFailText | 28908 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28919 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28934 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29009 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29033 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29039 | 2 | — | 0460-statistics-1.js |
| noteWord | 29042 | 1 | — | 0460-statistics-1.js |
| noteUses | 29044 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29058 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29721 | 9 | — | 0460-statistics-1.js |
| DISTS | 29731 | 7 | — | 0460-statistics-1.js |
| distCheck | 29740 | 7 | — | 0460-statistics-1.js |
| distPdf | 29748 | 14 | — | 0460-statistics-1.js |
| distMoments | 29783 | 7 | — | 0470-statistics-2.js |
| distRange | 29790 | 8 | — | 0470-statistics-2.js |
| distExpr | 29804 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29821 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29864 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29892 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29908 | 8 | — | 0470-statistics-2.js |
| tickNum | 29916 | 1 | — | 0470-statistics-2.js |
| binStep | 29920 | 10 | — | 0470-statistics-2.js |
| statPoly | 29931 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29952 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29954 | 1 | — | 0470-statistics-2.js |
| statsNow | 29960 | 1 | — | 0470-statistics-2.js |
| statsWith | 29964 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29975 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29998 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30012 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30746 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31111 | 1 | — | 0480-tools-1.js |
| toolMatches | 31112 | 6 | — | 0480-tools-1.js |
| toolTexts | 31123 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31136 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31145 | 4 | — | 0480-tools-1.js |
| toolMoment | 31154 | 1 | — | 0480-tools-1.js |
| toolCopy | 31155 | 1 | — | 0480-tools-1.js |
| toolKeep | 31156 | 1 | — | 0480-tools-1.js |
| toolMemo | 31158 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31159 | 1 | — | 0480-tools-1.js |
| itApi | 31160 | 8 | — | 0480-tools-1.js |
| loadCAD | 31169 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31175 | 4 | — | 0480-tools-1.js |
| cadApi | 31179 | 12 | — | 0480-tools-1.js |
| openCAD | 31191 | 4 | — | 0480-tools-1.js |
| pickCad | 31197 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31222 | 8 | — | 0480-tools-1.js |
| cadArrived | 31230 | 26 | — | 0480-tools-1.js |
| loadAR | 31257 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31260 | 4 | — | 0480-tools-1.js |
| arApi | 31266 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31273 | 3 | — | 0480-tools-1.js |
| loadTech | 31279 | 4 | — | 0480-tools-1.js |
| jsonOf | 31283 | 1 | — | 0480-tools-1.js |
| techApi | 31284 | 23 | — | 0480-tools-1.js |
| openTech | 31307 | 3 | — | 0480-tools-1.js |
| addToolLine | 31312 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31325 | 1 | — | 0480-tools-1.js |
| itKindOf | 31330 | 15 | — | 0480-tools-1.js |
| itWork | 31345 | 4 | — | 0480-tools-1.js |
| itPreview | 31350 | 8 | — | 0480-tools-1.js |
| itCommit | 31359 | 8 | — | 0480-tools-1.js |
| updateItBand | 31370 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31386 | 3 | — | 0480-tools-1.js |
| useTool | 31389 | 11 | — | 0480-tools-1.js |
| toolRow | 31400 | 5 | — | 0480-tools-1.js |
| openTools | 31405 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31448 | 2 | — | 0480-tools-1.js |
| PV | 31451 | 23 | — | 0480-tools-1.js |
| PHYS | 31476 | 144 | — | 0480-tools-1.js |
| sigDigits | 31621 | 8 | — | 0480-tools-1.js |
| sigRound | 31631 | 13 | — | 0480-tools-1.js |
| unitShow | 31645 | 1 | — | 0480-tools-1.js |
| supNum | 31646 | 1 | — | 0480-tools-1.js |
| unitDim | 31649 | 8 | — | 0480-tools-1.js |
| physValue | 31659 | 11 | — | 0480-tools-1.js |
| physParse | 31671 | 6 | — | 0480-tools-1.js |
| physSolve | 31678 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31718 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31917 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31918 | 1 | — | 0480-tools-1.js |
| prRng | 31921 | 5 | — | 0480-tools-1.js |
| prGcd | 31926 | 1 | — | 0480-tools-1.js |
| prQ | 31927 | 1 | — | 0480-tools-1.js |
| prQtext | 31928 | 1 | — | 0480-tools-1.js |
| prPoly | 31931 | 9 | — | 0480-tools-1.js |
| prMake | 31941 | 75 | — | 0480-tools-1.js |
| prSteps | 32017 | 1 | — | 0480-tools-1.js |
| prAsk | 32018 | 6 | — | 0480-tools-1.js |
| prAnswer | 32025 | 8 | — | 0480-tools-1.js |
| prParts | 32034 | 7 | — | 0480-tools-1.js |
| prJudge | 32042 | 23 | — | 0480-tools-1.js |
| prHint | 32066 | 11 | — | 0480-tools-1.js |
| prRedo | 32077 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32078 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32079 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32083 | 2 | — | 0480-tools-1.js |
| prIsIT | 32085 | 1 | — | 0480-tools-1.js |
| prSub | 32086 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32087 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32088 | 76 | — | 0480-tools-1.js |
| prAskIT | 32164 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32190 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32202 | 18 | — | 0480-tools-1.js |
| prHintIT | 32221 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32249 | 32 | — | 0480-tools-1.js |
| itGoName | 32397 | 6 | — | 0490-tools-2.js |
| itGo | 32403 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32408 | 23 | — | 0490-tools-2.js |
| openITIndex | 32431 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32445 | 13 | — | 0490-tools-2.js |
| prPrint | 32458 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32468 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32578 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32662 | 1 | — | 0490-tools-2.js |
| cardOf | 32671 | 1 | — | 0490-tools-2.js |
| levelName | 32672 | 1 | — | 0490-tools-2.js |
| openLearn | 32673 | 30 | — | 0490-tools-2.js |
| cardGraph | 32704 | 34 | — | 0490-tools-2.js |
| cardExample | 32741 | 18 | — | 0490-tools-2.js |
| cardSection | 32759 | 1 | — | 0490-tools-2.js |
| symLearned | 32776 | 1 | — | 0490-tools-2.js |
| symDictInto | 32777 | 26 | — | 0490-tools-2.js |
| symExample | 32805 | 5 | — | 0490-tools-2.js |
| symSlider | 32811 | 25 | — | 0490-tools-2.js |
| openSymCard | 32837 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32864 | 33 | — | 0490-tools-2.js |
| openCard | 32898 | 34 | — | 0490-tools-2.js |
| autoArgs | 32933 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32943 | 27 | — | 0490-tools-2.js |
| keyWhere | 32974 | 8 | — | 0490-tools-2.js |
| howShown | 32982 | 1 | — | 0490-tools-2.js |
| howGo | 32983 | 1 | — | 0490-tools-2.js |
| howRow | 32984 | 9 | — | 0490-tools-2.js |
| cardForLine | 32994 | 24 | — | 0490-tools-2.js |
| cardKeys | 33019 | 1 | — | 0490-tools-2.js |
| cardHow | 33024 | 7 | — | 0490-tools-2.js |
| lsE | 33032 | 1 | — | 0490-tools-2.js |
| lsS | 33033 | 1 | — | 0490-tools-2.js |
| lessonFill | 33044 | 10 | — | 0490-tools-2.js |
| prHow | 33055 | 1 | — | 0490-tools-2.js |
| unitSheet | 33058 | 10 | — | 0490-tools-2.js |
| newestLine | 33071 | 1 | — | 0490-tools-2.js |
| openToolId | 33072 | 1 | — | 0490-tools-2.js |
| open3dTry | 33073 | 7 | — | 0490-tools-2.js |
| needLine | 33080 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33081 | 36 | — | 0490-tools-2.js |
| openAppCard | 33117 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33136 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33141 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33149 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33161 | 8 | — | 0500-lists.js |
| openLists | 33169 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33179 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33238 | 2 | — | 0510-result-actions.js |
| copyActs | 33240 | 1 | — | 0510-result-actions.js |
| valueSheet | 33241 | 6 | — | 0510-result-actions.js |
| resultSheet | 33249 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33263 | 7 | — | 0510-result-actions.js |
| keepResult | 33275 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33442 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33644 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33680 | 10 | — | 0520-settings.js |
| fitBar | 33696 | 8 | — | 0520-settings.js |
| fitEntry | 33714 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33730 | 10 | — | 0520-settings.js |
| precisionSheet | 33741 | 14 | — | 0520-settings.js |
| cycle | 33755 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33781 | 5 | — | 0530-about.js |
| shareApp | 33787 | 6 | — | 0530-about.js |
| sendFeedback | 33795 | 9 | — | 0530-about.js |
| openAbout | 33804 | 51 | — | 0530-about.js |
| loadLicenses | 33856 | 10 | — | 0530-about.js |
| openLicenses | 33866 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33896 | 1 | — | 0540-pro.js |
| proPrompt | 33902 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33939 | 5 | — | 0540-pro.js |
| openTerms | 33947 | 1 | — | 0540-pro.js |
| cautionLine | 33953 | 4 | — | 0540-pro.js |
| joinSentences | 33958 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33963 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33975 | 1 | — | 0540-pro.js |
| PRO_LINE | 33977 | 24 | — | 0540-pro.js |
| PRO_INFO | 34002 | 32 | — | 0540-pro.js |
| proFeatures | 34038 | 7 | — | 0540-pro.js |
| proIco | 34068 | 6 | — | 0540-pro.js |
| freeFeatures | 34075 | 6 | — | 0540-pro.js |
| openPro | 34081 | 7 | — | 0540-pro.js |
| proStrip | 34092 | 18 | — | 0540-pro.js |
| fillPro | 34110 | 78 | — | 0540-pro.js |
| buyPro | 34188 | 4 | — | 0540-pro.js |
| restorePro | 34192 | 5 | — | 0540-pro.js |
| proChanged | 34198 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34214 | 30 | — | 0550-export.js |
| plainNumber | 34249 | 10 | — | 0550-export.js |
| clearHistImport | 34267 | 4 | histImport | 0550-export.js |
| importHistory | 34271 | 6 | histImport | 0550-export.js |
| csvContext | 34292 | 6 | — | 0550-export.js |
| readContext | 34298 | 13 | — | 0550-export.js |
| mapSnapshot | 34311 | 1 | — | 0550-export.js |
| fitFormOk | 34316 | 1 | — | 0550-export.js |
| histArith | 34322 | 28 | — | 0550-export.js |
| histValueOk | 34350 | 1 | — | 0550-export.js |
| histDec | 34358 | 1 | — | 0550-export.js |
| histKindCell | 34366 | 1 | — | 0550-export.js |
| histValueCell | 34373 | 1 | — | 0550-export.js |
| histSolFits | 34376 | 9 | — | 0550-export.js |
| histValueFits | 34388 | 21 | — | 0550-export.js |
| histToolFromFile | 34413 | 15 | — | 0550-export.js |
| histKeyExpr | 34429 | 1 | — | 0550-export.js |
| histFromComma | 34431 | 7 | — | 0550-export.js |
| histFromFile | 34442 | 6 | — | 0550-export.js |
| histExprFromFile | 34451 | 4 | — | 0550-export.js |
| histMinute | 34457 | 1 | — | 0550-export.js |
| histFileSame | 34470 | 23 | — | 0550-export.js |
| histAnswerKey | 34496 | 6 | — | 0550-export.js |
| histSameLine | 34505 | 2 | — | 0550-export.js |
| renumberRead | 34511 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34526 | 6 | — | 0550-export.js |
| parseHistoryFile | 34533 | 91 | — | 0550-export.js |
| histCsvKey | 34649 | 1 | — | 0550-export.js |
| readHistoryFile | 34658 | 85 | histPinned | 0550-export.js |
| historyFileText | 34747 | 1 | — | 0550-export.js |
| exportHistory | 34750 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34781 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34786 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34794 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34804 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34810 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34819 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34837 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34867 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34890 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34897 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34932 | 7 | — | 0570-back-pause.js |
| resetKeys | 34943 | 5 | — | 0570-back-pause.js |
| resetSheet | 34948 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34973 | 12 | — | 0570-back-pause.js |
| undoReady | 34987 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34991 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34993 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34996 | 7 | — | 0570-back-pause.js |
| resetAll | 35003 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35033 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35039 | 10 | — | 0570-back-pause.js |
| resetUndo | 35049 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35109 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35118 | 4 | — | 0570-back-pause.js |
| plainObj | 35122 | 1 | — | 0570-back-pause.js |
| keptInner | 35124 | 1 | — | 0570-back-pause.js |
| nameOk | 35126 | 1 | — | 0570-back-pause.js |
| textOk | 35127 | 1 | — | 0570-back-pause.js |
| defVarOk | 35128 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35129 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35132 | 2 | — | 0570-back-pause.js |
| backupValue | 35135 | 53 | — | 0570-back-pause.js |
| backupCheck | 35191 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35240 | 4 | — | 0570-back-pause.js |
| utf8Size | 35265 | 10 | — | 0570-back-pause.js |
| megabytes | 35275 | 1 | — | 0570-back-pause.js |
| groupedInt | 35276 | 1 | — | 0570-back-pause.js |
| backupOver | 35278 | 35 | — | 0570-back-pause.js |
| backupData | 35314 | 23 | — | 0570-back-pause.js |
| backupExport | 35337 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35374 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35388 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35406 | 13 | — | 0570-back-pause.js |
| backupArrived | 35420 | 7 | — | 0570-back-pause.js |
| backupSheet | 35428 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35458 | 12 | — | 0570-back-pause.js |
| backupApply | 35470 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35518 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35519 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35552 | 3 | — | 0580-boot.js |
| activeSkin | 35555 | 1 | — | 0580-boot.js |
| skinFace | 35557 | 6 | — | 0580-boot.js |
| openSettingAt | 35564 | 8 | — | 0580-boot.js |
| openThemes | 35573 | 5 | — | 0580-boot.js |
| closeSkinTip | 35583 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35584 | 21 | skinTip | 0580-boot.js |
| tellBars | 35608 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35618 | 7 | — | 0580-boot.js |
| addKeyHint | 35626 | 4 | — | 0580-boot.js |
| syncKeyHints | 35630 | 6 | — | 0580-boot.js |
| fitKeyHints | 35638 | 13 | — | 0580-boot.js |
| applyTheme | 35652 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35683 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35707 | 20 | — | 0580-boot.js |
| chooseLanguage | 35730 | 5 | — | 0580-boot.js |
| langAutoLabel | 35736 | 5 | — | 0580-boot.js |
| langAutoNote | 35741 | 1 | — | 0580-boot.js |
| setLanguage | 35742 | 25 | — | 0580-boot.js |
| boot | 35791 | 28 | — | 0580-boot.js |
| startupMark | 35824 | 8 | — | 0580-boot.js |
| startEngine | 35832 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
