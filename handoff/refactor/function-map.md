# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,890、ページの関数の一番上の関数 1,564、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22266 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30013 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29059 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23639 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22010 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5021 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26914 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25060 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15833 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33443 | 202 | settings | 0520-settings.js |
| openPlot | 13002 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21096 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24278 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31719 | 191 | tools | 0480-tools-1.js |
| openWhole | 8624 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18419 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20090 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19181 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16056 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20888 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30747 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28660 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25367 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31477 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16621 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15578 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10836 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15333 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13679 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20562 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10984 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1485 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2475 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27144 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1383 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10357 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1492 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1981 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2216 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25540 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7778 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2440 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25668 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28933 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1489 | 45 | 2 | keepLine, releaseKept |
| histSel | 1465 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1494 | 7 | 2 | liveCell, liveCellOff |
| page | 1776 | 7 | 2 | setPage, settingsChanged |
| sugData | 11862 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35518 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1465 | 4 | 2 | closeNews, showNews |
| memory | 1467 | 4 | 2 | memAdd, memOp |
| fromBand | 1495 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 4998 | 3 | 2 | commit, commitWork |
| stopping | 4998 | 3 | 2 | commit, commitWork |
| skinTip | 35583 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1465 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1494 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1565 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1493 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4998 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11324 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11862 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34265 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26359 | 4 | 1 | digitsMark |
| histReveal | 1498 | 3 | 1 | revealHistLine |
| pinch | 1625 | 3 | 1 | bindPinch |
| engineName | 33772 | 3 | 1 | startEngine |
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
| sheet | 10985 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11003 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11012 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11033 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11039 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11060 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11066 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11076 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11091 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11123 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11128 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11167 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11186 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11230 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11297 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11305 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11325 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11330 | 14 | — | 0160-examples.js |
| runStarter | 11344 | 6 | nextOpts | 0160-examples.js |
| useExample | 11492 | 5 | — | 0160-examples.js |
| openExamples | 11497 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11531 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11566 | 7 | — | 0170-catalogs.js |
| catName | 11610 | 1 | — | 0170-catalogs.js |
| openCatalog | 11729 | 73 | — | 0170-catalogs.js |
| catalogRow | 11802 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11835 | 11 | — | 0170-catalogs.js |
| useItem | 11846 | 5 | — | 0170-catalogs.js |
| unitText | 11888 | 5 | — | 0170-catalogs.js |
| loadSugData | 11893 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11900 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11928 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11944 | 15 | — | 0170-catalogs.js |
| unitsIn | 11961 | 14 | — | 0170-catalogs.js |
| unitNote | 11975 | 1 | — | 0170-catalogs.js |
| conversionChips | 11977 | 13 | — | 0170-catalogs.js |
| nameChips | 11992 | 40 | — | 0170-catalogs.js |
| unitCategory | 12033 | 4 | — | 0170-catalogs.js |
| showSuggest | 12037 | 11 | — | 0170-catalogs.js |
| applySuggest | 12049 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12070 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12110 | 62 | — | 0170-catalogs.js |
| argContext | 12177 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12195 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12230 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12258 | 1 | — | 0180-plot.js |
| topParts | 12260 | 12 | — | 0180-plot.js |
| topEquals | 12273 | 9 | — | 0180-plot.js |
| lineItems | 12285 | 28 | — | 0180-plot.js |
| equal2dKey | 12317 | 1 | — | 0180-plot.js |
| equal2dFor | 12318 | 9 | — | 0180-plot.js |
| plotItems | 12327 | 7 | — | 0180-plot.js |
| itemDefines | 12337 | 1 | — | 0180-plot.js |
| boxKind | 12351 | 1 | — | 0180-plot.js |
| tRange | 12353 | 1 | — | 0180-plot.js |
| sampleCurve | 12355 | 27 | — | 0180-plot.js |
| marchCells | 12384 | 48 | — | 0180-plot.js |
| gridAxis | 12432 | 1 | — | 0180-plot.js |
| computeImplicit | 12434 | 50 | — | 0180-plot.js |
| implicitWindow | 12485 | 8 | — | 0180-plot.js |
| shownExpr | 12496 | 1 | — | 0180-plot.js |
| setItems | 12497 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12537 | 1 | — | 0190-sliders.js |
| sliderLetters | 12539 | 13 | — | 0190-sliders.js |
| withSliders | 12553 | 4 | — | 0190-sliders.js |
| sliderOf | 12560 | 9 | — | 0190-sliders.js |
| sliderSet | 12569 | 5 | — | 0190-sliders.js |
| sliderNum | 12575 | 5 | — | 0190-sliders.js |
| sliderValues | 12580 | 5 | — | 0190-sliders.js |
| sliderShown | 12585 | 1 | — | 0190-sliders.js |
| sliderBox | 12588 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12714 | 22 | — | 0190-sliders.js |
| sliderGif | 12738 | 39 | — | 0190-sliders.js |
| frameWithBand | 12778 | 12 | — | 0190-sliders.js |
| closedCurve | 12792 | 6 | — | 0190-sliders.js |
| selfCrossings | 12804 | 35 | — | 0190-sliders.js |
| crossesItself | 12839 | 38 | — | 0190-sliders.js |
| overlapShare | 12880 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12916 | 1 | — | 0190-sliders.js |
| curveValue | 12917 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12931 | 23 | — | 0190-sliders.js |
| computeCurves | 12954 | 9 | — | 0190-sliders.js |
| curvesBox | 12964 | 8 | — | 0190-sliders.js |
| drawCurves | 12972 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12992 | 10 | — | 0190-sliders.js |
| openPlot | 13002 | 197 | — | 0190-sliders.js |
| openPlotWith | 13207 | 30 | — | 0190-sliders.js |
| askEngine | 13243 | 4 | — | 0190-sliders.js |
| numValue | 13251 | 4 | — | 0190-sliders.js |
| exactText | 13256 | 4 | — | 0190-sliders.js |
| applyPending | 13261 | 45 | — | 0190-sliders.js |
| compute | 13306 | 92 | — | 0190-sliders.js |
| autoView | 13398 | 50 | — | 0190-sliders.js |
| ctlRoom | 13449 | 4 | — | 0190-sliders.js |
| withoutRoom | 13454 | 5 | — | 0190-sliders.js |
| gifRoom | 13460 | 5 | — | 0190-sliders.js |
| niceStep | 13465 | 6 | — | 0190-sliders.js |
| engineNum | 13472 | 3 | — | 0190-sliders.js |
| fmt | 13476 | 7 | — | 0190-sliders.js |
| gridValues | 13485 | 8 | — | 0190-sliders.js |
| viewOk | 13494 | 4 | — | 0190-sliders.js |
| draw | 13498 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13609 | 27 | — | 0190-sliders.js |
| shortValue | 13638 | 10 | — | 0190-sliders.js |
| zoom | 13648 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13679 | 134 | — | 0190-sliders.js |
| showPoint | 13813 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13839 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13888 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13889 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13894 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13910 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13914 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13915 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13930 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13957 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13967 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13988 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14040 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14044 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14045 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14047 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14056 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14067 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14078 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14089 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14113 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14126 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14147 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14154 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14161 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14180 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14198 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14200 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14213 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14240 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14242 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14247 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14260 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14268 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14270 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14289 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14312 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14318 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14325 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14344 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14370 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14382 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14395 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14402 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14403 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14405 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14406 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14412 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14429 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14456 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14524 | 56 | — | 0230-area.js |
| syncAreaBox | 14581 | 8 | — | 0230-area.js |
| setAreaOpen | 14591 | 11 | — | 0230-area.js |
| revToggled | 14604 | 11 | — | 0230-area.js |
| revFailed | 14623 | 6 | — | 0230-area.js |
| revLit | 14629 | 1 | — | 0230-area.js |
| revTo3d | 14630 | 25 | — | 0230-area.js |
| revHint | 14657 | 5 | — | 0230-area.js |
| revReady | 14664 | 7 | — | 0230-area.js |
| buildShapes | 14675 | 27 | — | 0230-area.js |
| buildShapes2d | 14702 | 1 | — | 0230-area.js |
| drawShape2d | 14705 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14716 | 19 | — | 0230-area.js |
| areaG | 14735 | 1 | — | 0230-area.js |
| areaTyped | 14739 | 1 | — | 0230-area.js |
| areaPairChanged | 14740 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14807 | 16 | — | 0230-area.js |
| findCrossings | 14825 | 32 | — | 0230-area.js |
| niceNumber | 14859 | 14 | — | 0230-area.js |
| short | 14873 | 1 | — | 0230-area.js |
| numberPart | 14875 | 4 | — | 0230-area.js |
| splitRoots | 14880 | 8 | — | 0230-area.js |
| computeArea | 14891 | 10 | — | 0230-area.js |
| areaKey | 14902 | 4 | — | 0230-area.js |
| showAreaMode | 14906 | 7 | — | 0230-area.js |
| setAreaMode | 14913 | 11 | — | 0230-area.js |
| revealArea | 14925 | 9 | — | 0230-area.js |
| computeAreaOnly | 14935 | 72 | — | 0230-area.js |
| numberPartVec | 15007 | 1 | — | 0230-area.js |
| seriesY | 15010 | 11 | — | 0230-area.js |
| drawArea | 15021 | 88 | — | 0230-area.js |
| fmtK | 15110 | 5 | — | 0230-area.js |
| revState | 15116 | 4 | — | 0230-area.js |
| revUndoable | 15120 | 12 | — | 0230-area.js |
| revRestore | 15132 | 7 | — | 0230-area.js |
| revOpen | 15140 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15159 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15160 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15162 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15167 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15177 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15180 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15193 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15227 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15234 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15242 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15262 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15272 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15276 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15331 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15333 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15471 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15498 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15578 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15722 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15754 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15767 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15783 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15784 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15786 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15798 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15811 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15818 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15822 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15833 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16039 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16056 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16222 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16240 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16243 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16267 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16287 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16294 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16319 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16332 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16398 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16512 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16547 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16560 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16590 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16612 | 1 | — | 0260-volume.js |
| shapeTo3d | 16614 | 7 | — | 0260-volume.js |
| buildVolume3d | 16621 | 143 | — | 0260-volume.js |
| volumeAuto | 16766 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16778 | 6 | — | 0260-volume.js |
| drawSphere | 16786 | 25 | — | 0260-volume.js |
| clearVolume | 16812 | 8 | — | 0260-volume.js |
| setVolumeShade | 16822 | 15 | — | 0260-volume.js |
| solidNow | 16845 | 7 | — | 0260-volume.js |
| showSolidValues | 16852 | 17 | — | 0260-volume.js |
| solidRefresh | 16870 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16875 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16882 | 30 | — | 0260-volume.js |
| volumeSetup | 16913 | 10 | — | 0260-volume.js |
| realRegion | 16933 | 9 | — | 0260-volume.js |
| findRealRegion | 16942 | 58 | — | 0260-volume.js |
| signChanges | 17001 | 9 | — | 0260-volume.js |
| polar | 17010 | 1 | — | 0260-volume.js |
| regionExpr | 17013 | 6 | — | 0260-volume.js |
| regionNumeric | 17021 | 10 | — | 0260-volume.js |
| regionDigits | 17032 | 1 | — | 0260-volume.js |
| regionExact | 17038 | 1 | — | 0260-volume.js |
| regionIntegral | 17041 | 9 | — | 0260-volume.js |
| aboutValue | 17051 | 1 | — | 0260-volume.js |
| computeVolume | 17054 | 32 | — | 0260-volume.js |
| encOffer | 17089 | 9 | — | 0260-volume.js |
| computeSurface | 17100 | 64 | — | 0260-volume.js |
| encD | 17187 | 1 | — | 0260-volume.js |
| encGrid | 17189 | 5 | — | 0260-volume.js |
| encParts | 17195 | 22 | — | 0260-volume.js |
| encEdge | 17219 | 14 | — | 0260-volume.js |
| nearSimples | 17234 | 12 | — | 0260-volume.js |
| nearSimple | 17246 | 1 | — | 0260-volume.js |
| shiftSq | 17248 | 1 | — | 0260-volume.js |
| encValues | 17250 | 1 | — | 0260-volume.js |
| encRound | 17252 | 39 | — | 0260-volume.js |
| encRect | 17293 | 33 | — | 0260-volume.js |
| encSum | 17328 | 28 | — | 0260-volume.js |
| encNumeric | 17358 | 6 | — | 0260-volume.js |
| encText | 17365 | 12 | — | 0260-volume.js |
| encExpr | 17379 | 13 | — | 0260-volume.js |
| encIntegral | 17394 | 20 | — | 0260-volume.js |
| encRegion | 17417 | 34 | — | 0260-volume.js |
| computeEnclosed | 17452 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17542 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17543 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17557 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17574 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17576 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17675 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17747 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17764 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17764 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17766 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17773 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17788 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17796 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17802 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17836 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17846 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17858 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17942 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17948 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17966 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18039 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18041 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18050 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18075 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18106 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18172 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18192 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18205 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18216 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18217 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18223 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18273 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18274 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18280 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18304 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18313 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18344 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18351 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18354 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18361 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18379 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18383 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18406 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18413 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18418 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18419 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18599 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18612 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18662 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18670 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18686 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18720 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18738 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18739 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18746 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18752 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18764 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18769 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18784 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18803 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18824 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18874 | 10 | — | 0290-3d-plot-1.js |
| labText | 18885 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18888 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18889 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18900 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18915 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18920 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18939 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18954 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18983 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18985 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18987 | 1 | — | 0290-3d-plot-1.js |
| digits | 18989 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18999 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19003 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19010 | 29 | — | 0290-3d-plot-1.js |
| digText | 19040 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19049 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19051 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19053 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19057 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19069 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19149 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19158 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19174 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19181 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19350 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19377 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19406 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19427 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19439 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19452 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19465 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19525 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19528 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19557 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19635 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19666 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19708 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19754 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19761 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19767 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19776 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19781 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19787 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19788 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19789 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19793 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19794 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19795 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19803 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19855 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19879 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19936 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19966 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19997 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20021 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20028 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20083 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20090 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20301 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20320 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20363 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20366 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20367 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20369 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20373 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20379 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20494 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20542 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20562 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20697 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20710 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20767 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20888 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21053 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21096 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21296 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21317 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21319 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21330 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21349 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21380 | 1 | — | 0310-3d-plot-3.js |
| pp | 21382 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21385 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21392 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21402 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21409 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21447 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21487 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21495 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21502 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21532 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21534 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21541 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21558 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21572 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21647 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21762 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21832 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21861 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21914 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21939 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21998 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22010 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22262 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22266 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23049 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23062 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23083 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23114 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23334 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23335 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23337 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23346 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23347 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23349 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23352 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23353 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23359 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23370 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23371 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23384 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23417 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23429 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23449 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23472 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23496 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23517 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23532 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23552 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23577 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23587 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23610 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23639 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24163 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24169 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24171 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24190 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24248 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24252 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24258 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24266 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24278 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24480 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24483 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24486 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24487 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24488 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24514 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24521 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24533 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24542 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24562 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24585 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24591 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24595 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24614 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24652 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24696 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24730 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24732 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24733 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24739 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24741 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24753 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24766 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24778 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24789 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24808 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24821 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24843 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24850 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24862 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24867 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24912 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24940 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24955 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24992 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25060 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25271 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25296 | 14 | — | 0380-user-definitions.js |
| noteNames | 25311 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25327 | 26 | — | 0380-user-definitions.js |
| renameDef | 25357 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25366 | 1 | — | 0380-user-definitions.js |
| openDefs | 25367 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25514 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25522 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25541 | 9 | — | 0390-exchange-rates.js |
| openRates | 25550 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25584 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25594 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25595 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25604 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25615 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25625 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25669 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25689 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25700 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25713 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25726 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25727 | 30 | — | 0400-history-search-selection.js |
| selKey | 25762 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25763 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25777 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25801 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25805 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25824 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25832 | 12 | — | 0400-history-search-selection.js |
| selMore | 25844 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25914 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25919 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25930 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25935 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25951 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25960 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25985 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26010 | 12 | — | 0410-memory-keys.js |
| showMemory | 26022 | 6 | — | 0410-memory-keys.js |
| memOp | 26034 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26051 | 3 | — | 0410-memory-keys.js |
| memAdd | 26054 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26104 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26121 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26131 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26137 | 5 | — | 0420-what-is-new.js |
| closeNews | 26144 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26145 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26190 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26213 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26214 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26217 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26228 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26230 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26259 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26269 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26274 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26283 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26333 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26335 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26351 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26360 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26369 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26387 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26409 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26427 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26436 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26453 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26456 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26462 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26471 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26481 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26492 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26515 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26536 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26537 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26551 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26557 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26563 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26578 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26682 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26689 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26717 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26723 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26732 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26739 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26748 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26753 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26758 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26759 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26760 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26769 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26774 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26785 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26792 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26816 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26819 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26836 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26867 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26874 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26877 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26880 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26884 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26895 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26914 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27129 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27147 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27149 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27157 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27160 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27169 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27176 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27183 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27211 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27212 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27216 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27228 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27242 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27304 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27337 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27426 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27439 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27472 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27535 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27537 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27573 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27580 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27582 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27583 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27585 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27585 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27586 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27588 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27590 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27591 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27594 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27598 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27598 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27600 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27601 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27602 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27604 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27606 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27619 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27625 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27628 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27629 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27633 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27694 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27704 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27714 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27817 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27892 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27942 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28015 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28055 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28060 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28066 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28124 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28133 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28153 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28155 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28161 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28207 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28222 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28226 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28232 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28238 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28284 | 1 | — | 0450-conversion.js |
| fuelFrom | 28285 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28288 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28307 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28309 | 5 | — | 0460-statistics-1.js |
| statNum | 28315 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28330 | 5 | — | 0460-statistics-1.js |
| statVal | 28339 | 4 | — | 0460-statistics-1.js |
| statPlain | 28350 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28371 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28383 | 10 | — | 0460-statistics-1.js |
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
| statsWith | 29965 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29976 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29999 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30013 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30747 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31112 | 1 | — | 0480-tools-1.js |
| toolMatches | 31113 | 6 | — | 0480-tools-1.js |
| toolTexts | 31124 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31137 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31146 | 4 | — | 0480-tools-1.js |
| toolMoment | 31155 | 1 | — | 0480-tools-1.js |
| toolCopy | 31156 | 1 | — | 0480-tools-1.js |
| toolKeep | 31157 | 1 | — | 0480-tools-1.js |
| toolMemo | 31159 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31160 | 1 | — | 0480-tools-1.js |
| itApi | 31161 | 8 | — | 0480-tools-1.js |
| loadCAD | 31170 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31176 | 4 | — | 0480-tools-1.js |
| cadApi | 31180 | 12 | — | 0480-tools-1.js |
| openCAD | 31192 | 4 | — | 0480-tools-1.js |
| pickCad | 31198 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31223 | 8 | — | 0480-tools-1.js |
| cadArrived | 31231 | 26 | — | 0480-tools-1.js |
| loadAR | 31258 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31261 | 4 | — | 0480-tools-1.js |
| arApi | 31267 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31274 | 3 | — | 0480-tools-1.js |
| loadTech | 31280 | 4 | — | 0480-tools-1.js |
| jsonOf | 31284 | 1 | — | 0480-tools-1.js |
| techApi | 31285 | 23 | — | 0480-tools-1.js |
| openTech | 31308 | 3 | — | 0480-tools-1.js |
| addToolLine | 31313 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31326 | 1 | — | 0480-tools-1.js |
| itKindOf | 31331 | 15 | — | 0480-tools-1.js |
| itWork | 31346 | 4 | — | 0480-tools-1.js |
| itPreview | 31351 | 8 | — | 0480-tools-1.js |
| itCommit | 31360 | 8 | — | 0480-tools-1.js |
| updateItBand | 31371 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31387 | 3 | — | 0480-tools-1.js |
| useTool | 31390 | 11 | — | 0480-tools-1.js |
| toolRow | 31401 | 5 | — | 0480-tools-1.js |
| openTools | 31406 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31449 | 2 | — | 0480-tools-1.js |
| PV | 31452 | 23 | — | 0480-tools-1.js |
| PHYS | 31477 | 144 | — | 0480-tools-1.js |
| sigDigits | 31622 | 8 | — | 0480-tools-1.js |
| sigRound | 31632 | 13 | — | 0480-tools-1.js |
| unitShow | 31646 | 1 | — | 0480-tools-1.js |
| supNum | 31647 | 1 | — | 0480-tools-1.js |
| unitDim | 31650 | 8 | — | 0480-tools-1.js |
| physValue | 31660 | 11 | — | 0480-tools-1.js |
| physParse | 31672 | 6 | — | 0480-tools-1.js |
| physSolve | 31679 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31719 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31918 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31919 | 1 | — | 0480-tools-1.js |
| prRng | 31922 | 5 | — | 0480-tools-1.js |
| prGcd | 31927 | 1 | — | 0480-tools-1.js |
| prQ | 31928 | 1 | — | 0480-tools-1.js |
| prQtext | 31929 | 1 | — | 0480-tools-1.js |
| prPoly | 31932 | 9 | — | 0480-tools-1.js |
| prMake | 31942 | 75 | — | 0480-tools-1.js |
| prSteps | 32018 | 1 | — | 0480-tools-1.js |
| prAsk | 32019 | 6 | — | 0480-tools-1.js |
| prAnswer | 32026 | 8 | — | 0480-tools-1.js |
| prParts | 32035 | 7 | — | 0480-tools-1.js |
| prJudge | 32043 | 23 | — | 0480-tools-1.js |
| prHint | 32067 | 11 | — | 0480-tools-1.js |
| prRedo | 32078 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32079 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32080 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32084 | 2 | — | 0480-tools-1.js |
| prIsIT | 32086 | 1 | — | 0480-tools-1.js |
| prSub | 32087 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32088 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32089 | 76 | — | 0480-tools-1.js |
| prAskIT | 32165 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32191 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32203 | 18 | — | 0480-tools-1.js |
| prHintIT | 32222 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32250 | 32 | — | 0480-tools-1.js |
| itGoName | 32398 | 6 | — | 0490-tools-2.js |
| itGo | 32404 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32409 | 23 | — | 0490-tools-2.js |
| openITIndex | 32432 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32446 | 13 | — | 0490-tools-2.js |
| prPrint | 32459 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32469 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32579 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32663 | 1 | — | 0490-tools-2.js |
| cardOf | 32672 | 1 | — | 0490-tools-2.js |
| levelName | 32673 | 1 | — | 0490-tools-2.js |
| openLearn | 32674 | 30 | — | 0490-tools-2.js |
| cardGraph | 32705 | 34 | — | 0490-tools-2.js |
| cardExample | 32742 | 18 | — | 0490-tools-2.js |
| cardSection | 32760 | 1 | — | 0490-tools-2.js |
| symLearned | 32777 | 1 | — | 0490-tools-2.js |
| symDictInto | 32778 | 26 | — | 0490-tools-2.js |
| symExample | 32806 | 5 | — | 0490-tools-2.js |
| symSlider | 32812 | 25 | — | 0490-tools-2.js |
| openSymCard | 32838 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32865 | 33 | — | 0490-tools-2.js |
| openCard | 32899 | 34 | — | 0490-tools-2.js |
| autoArgs | 32934 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32944 | 27 | — | 0490-tools-2.js |
| keyWhere | 32975 | 8 | — | 0490-tools-2.js |
| howShown | 32983 | 1 | — | 0490-tools-2.js |
| howGo | 32984 | 1 | — | 0490-tools-2.js |
| howRow | 32985 | 9 | — | 0490-tools-2.js |
| cardForLine | 32995 | 24 | — | 0490-tools-2.js |
| cardKeys | 33020 | 1 | — | 0490-tools-2.js |
| cardHow | 33025 | 7 | — | 0490-tools-2.js |
| lsE | 33033 | 1 | — | 0490-tools-2.js |
| lsS | 33034 | 1 | — | 0490-tools-2.js |
| lessonFill | 33045 | 10 | — | 0490-tools-2.js |
| prHow | 33056 | 1 | — | 0490-tools-2.js |
| unitSheet | 33059 | 10 | — | 0490-tools-2.js |
| newestLine | 33072 | 1 | — | 0490-tools-2.js |
| openToolId | 33073 | 1 | — | 0490-tools-2.js |
| open3dTry | 33074 | 7 | — | 0490-tools-2.js |
| needLine | 33081 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33082 | 36 | — | 0490-tools-2.js |
| openAppCard | 33118 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33137 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33142 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33150 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33162 | 8 | — | 0500-lists.js |
| openLists | 33170 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33180 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33239 | 2 | — | 0510-result-actions.js |
| copyActs | 33241 | 1 | — | 0510-result-actions.js |
| valueSheet | 33242 | 6 | — | 0510-result-actions.js |
| resultSheet | 33250 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33264 | 7 | — | 0510-result-actions.js |
| keepResult | 33276 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33443 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33645 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33681 | 10 | — | 0520-settings.js |
| fitBar | 33697 | 8 | — | 0520-settings.js |
| fitEntry | 33715 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33731 | 10 | — | 0520-settings.js |
| precisionSheet | 33742 | 14 | — | 0520-settings.js |
| cycle | 33756 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33782 | 5 | — | 0530-about.js |
| shareApp | 33788 | 6 | — | 0530-about.js |
| sendFeedback | 33796 | 9 | — | 0530-about.js |
| openAbout | 33805 | 51 | — | 0530-about.js |
| loadLicenses | 33857 | 10 | — | 0530-about.js |
| openLicenses | 33867 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33897 | 1 | — | 0540-pro.js |
| proPrompt | 33903 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33940 | 5 | — | 0540-pro.js |
| openTerms | 33948 | 1 | — | 0540-pro.js |
| cautionLine | 33954 | 4 | — | 0540-pro.js |
| joinSentences | 33959 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33964 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33976 | 1 | — | 0540-pro.js |
| PRO_LINE | 33978 | 24 | — | 0540-pro.js |
| PRO_INFO | 34003 | 32 | — | 0540-pro.js |
| proFeatures | 34039 | 7 | — | 0540-pro.js |
| proIco | 34069 | 6 | — | 0540-pro.js |
| freeFeatures | 34076 | 6 | — | 0540-pro.js |
| openPro | 34082 | 7 | — | 0540-pro.js |
| proStrip | 34093 | 18 | — | 0540-pro.js |
| fillPro | 34111 | 78 | — | 0540-pro.js |
| buyPro | 34189 | 4 | — | 0540-pro.js |
| restorePro | 34193 | 5 | — | 0540-pro.js |
| proChanged | 34199 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34215 | 30 | — | 0550-export.js |
| plainNumber | 34250 | 10 | — | 0550-export.js |
| clearHistImport | 34268 | 4 | histImport | 0550-export.js |
| importHistory | 34272 | 6 | histImport | 0550-export.js |
| csvContext | 34293 | 6 | — | 0550-export.js |
| readContext | 34299 | 13 | — | 0550-export.js |
| mapSnapshot | 34312 | 1 | — | 0550-export.js |
| fitFormOk | 34317 | 1 | — | 0550-export.js |
| histArith | 34323 | 28 | — | 0550-export.js |
| histValueOk | 34351 | 1 | — | 0550-export.js |
| histDec | 34359 | 1 | — | 0550-export.js |
| histKindCell | 34367 | 1 | — | 0550-export.js |
| histValueCell | 34374 | 1 | — | 0550-export.js |
| histSolFits | 34377 | 9 | — | 0550-export.js |
| histValueFits | 34389 | 21 | — | 0550-export.js |
| histToolFromFile | 34414 | 15 | — | 0550-export.js |
| histKeyExpr | 34430 | 1 | — | 0550-export.js |
| histFromComma | 34432 | 7 | — | 0550-export.js |
| histFromFile | 34443 | 6 | — | 0550-export.js |
| histExprFromFile | 34452 | 4 | — | 0550-export.js |
| histMinute | 34458 | 1 | — | 0550-export.js |
| histFileSame | 34471 | 23 | — | 0550-export.js |
| histAnswerKey | 34497 | 6 | — | 0550-export.js |
| histSameLine | 34506 | 2 | — | 0550-export.js |
| renumberRead | 34512 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34527 | 6 | — | 0550-export.js |
| parseHistoryFile | 34534 | 91 | — | 0550-export.js |
| histCsvKey | 34650 | 1 | — | 0550-export.js |
| readHistoryFile | 34659 | 85 | histPinned | 0550-export.js |
| historyFileText | 34748 | 1 | — | 0550-export.js |
| exportHistory | 34751 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34782 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34787 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34795 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34805 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34811 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34820 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34838 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34868 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34891 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34898 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34933 | 7 | — | 0570-back-pause.js |
| resetKeys | 34944 | 5 | — | 0570-back-pause.js |
| resetSheet | 34949 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34974 | 12 | — | 0570-back-pause.js |
| undoReady | 34988 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34992 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34994 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34997 | 7 | — | 0570-back-pause.js |
| resetAll | 35004 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35034 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35040 | 10 | — | 0570-back-pause.js |
| resetUndo | 35050 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35110 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35119 | 4 | — | 0570-back-pause.js |
| plainObj | 35123 | 1 | — | 0570-back-pause.js |
| keptInner | 35125 | 1 | — | 0570-back-pause.js |
| nameOk | 35127 | 1 | — | 0570-back-pause.js |
| textOk | 35128 | 1 | — | 0570-back-pause.js |
| defVarOk | 35129 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35130 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35133 | 2 | — | 0570-back-pause.js |
| backupValue | 35136 | 53 | — | 0570-back-pause.js |
| backupCheck | 35192 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35241 | 4 | — | 0570-back-pause.js |
| utf8Size | 35266 | 10 | — | 0570-back-pause.js |
| megabytes | 35276 | 1 | — | 0570-back-pause.js |
| groupedInt | 35277 | 1 | — | 0570-back-pause.js |
| backupOver | 35279 | 35 | — | 0570-back-pause.js |
| backupData | 35315 | 23 | — | 0570-back-pause.js |
| backupExport | 35338 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35375 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35389 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35407 | 13 | — | 0570-back-pause.js |
| backupArrived | 35421 | 7 | — | 0570-back-pause.js |
| backupSheet | 35429 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35459 | 12 | — | 0570-back-pause.js |
| backupApply | 35471 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35519 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35520 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35553 | 3 | — | 0580-boot.js |
| activeSkin | 35556 | 1 | — | 0580-boot.js |
| skinFace | 35558 | 6 | — | 0580-boot.js |
| openSettingAt | 35565 | 8 | — | 0580-boot.js |
| openThemes | 35574 | 5 | — | 0580-boot.js |
| closeSkinTip | 35584 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35585 | 21 | skinTip | 0580-boot.js |
| tellBars | 35609 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35619 | 7 | — | 0580-boot.js |
| addKeyHint | 35627 | 4 | — | 0580-boot.js |
| syncKeyHints | 35631 | 6 | — | 0580-boot.js |
| fitKeyHints | 35639 | 13 | — | 0580-boot.js |
| applyTheme | 35653 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35684 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35708 | 20 | — | 0580-boot.js |
| chooseLanguage | 35731 | 5 | — | 0580-boot.js |
| langAutoLabel | 35737 | 5 | — | 0580-boot.js |
| langAutoNote | 35742 | 1 | — | 0580-boot.js |
| setLanguage | 35743 | 25 | — | 0580-boot.js |
| boot | 35792 | 28 | — | 0580-boot.js |
| startupMark | 35825 | 8 | — | 0580-boot.js |
| startEngine | 35833 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
